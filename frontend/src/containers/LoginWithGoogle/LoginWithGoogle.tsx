import * as React from 'react';
import {
	Button,
} from '@chakra-ui/react';



import { GoogleIcon } from '../../components/Icons/Google';
import { useGoogle登录 } from '@react-oauth/google';

interface 登录WithGoogleProps {
	responseGoogleSuccess: (googleResponse: any) => void;
	responseGoogleFailure: (error: any) => void;
	buttonText: string;
}

const 登录WithGoogle = (
	{ responseGoogleSuccess, responseGoogleFailure, buttonText }: 登录WithGoogleProps
) => {


	const handleResponseGoogleSuccess = React.useCallback((googleResponse: any) => {
		responseGoogleSuccess(googleResponse);
	}, [responseGoogleSuccess])



	const handleResponseGoogleFailure = React.useCallback((error) => {
		responseGoogleFailure(error)
	}, [responseGoogleFailure])


	const googleSignIn = useGoogle登录({
		onSuccess: handleResponseGoogleSuccess,
		onError: handleResponseGoogleFailure
	});


	return (
		<Button
			onClick={() => googleSignIn()}
			isFullWidth
			size='lg' leftIcon={<GoogleIcon />}>
			{buttonText}
		</Button>
	);
};

export default 登录WithGoogle;
