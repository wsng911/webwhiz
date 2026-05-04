import * as React from 'react';
import {
	ChakraProvider,
	Box,
	Grid,
} from '@chakra-ui/react';
import '@fontsource/inter/100.css'
import '@fontsource/inter/200.css'
import '@fontsource/inter/300.css'
import '@fontsource/inter/400.css'
import '@fontsource/inter/500.css'
import '@fontsource/inter/600.css'
import '@fontsource/inter/700.css'
import '@fontsource/inter/800.css'
import '@fontsource/inter/900.css'
import theme from './theme/theme';
import {
	BrowserRouter as Router,
	Switch,
	Route,
} from 'react-router-dom';
import SignUp from './containers/SignUp/SignUp';
import axios from 'axios';
import { removeAuthenticationDetails, setAuthDetails } from './utils/authUtils';
import 登录 from './containers/登录/登录';
import { 私有Route } from './components/私有Route/私有Route';
import { App } from './containers/App/App';
import { 创建ChatBots } from './containers/创建ChatBots/创建ChatBots';
import 编辑Chatbot from './containers/编辑Chatbot/编辑Chatbot';
import { GoogleOAuthProvider } from '@react-oauth/google';
import { GOOGLE_AUTH_ID } from './config';
import { 确认ationProvider } from './providers/providers';

interface AppState {
	isAuthenticated: boolean;
}
interface AppProps {}
export class Base extends React.Component<AppProps, AppState> {
	public constructor(props: any) {
		super(props);
		this.state = {
			isAuthenticated: !!localStorage.getItem('accesstoken'),
		};
		this.interceptor();
	}
	interceptor() {
		axios.interceptors.response.use(
			(response: any) => {
				return response;
			},
			(error: any) => {
				if (error.response && error.response.status === 401) {
					removeAuthenticationDetails();
					this.setState({
						isAuthenticated: false,
					});
				}
				return Promise.reject(error);
			}
		);
		const token = localStorage.getItem('accesstoken');
		if (!token) {
			this.setState({
				isAuthenticated: false,
			});
		} else {
			this.setState({
				isAuthenticated: true,
			});
			setAuthDetails(token as string);
		}
	}
	on登录In = (token: string) => {
		setAuthDetails(token as string);
		this.setState({
			isAuthenticated: true,
		});
	};
	on登录Out = () => {
		removeAuthenticationDetails();
		this.setState({
			isAuthenticated: false,
		});
	};

	getAppRoutes = () => {
		return <Box>
			<Grid minH='100vh'>
				<确认ationProvider>
					<Router>
						<Switch>
							<Route path='/sign-up'>
								<SignUp onSignUp={this.on登录In} />
							</Route>
							<Route path='/login'>
								<登录 on登录In={this.on登录In} />
							</Route>
							<私有Route
								isAuthenticated={this.state.isAuthenticated}
								path='/app/create-chatbot'
								component={创建ChatBots}
							></私有Route>
							<私有Route
								isAuthenticated={this.state.isAuthenticated}
								path='/app/edit-chatbot/:chatbotId/:step/'
								component={编辑Chatbot}
							></私有Route>
							<私有Route
								isAuthenticated={this.state.isAuthenticated}
								path='/app'
								on登录Out={this.on登录Out}
								component={App}
							></私有Route>
							<私有Route
								path='/'
								isAuthenticated={this.state.isAuthenticated}
								on登录Out={this.on登录Out}
								component={App}
							></私有Route>
						</Switch>
					</Router>
				</确认ationProvider>
			</Grid>
		</Box>
	}

	render() {
		return (
			<ChakraProvider theme={theme}>
				{GOOGLE_AUTH_ID ? <GoogleOAuthProvider clientId={GOOGLE_AUTH_ID}>
					{this.getAppRoutes()}
				</GoogleOAuthProvider> : this.getAppRoutes()}
				
			</ChakraProvider>
		);
	}
}
