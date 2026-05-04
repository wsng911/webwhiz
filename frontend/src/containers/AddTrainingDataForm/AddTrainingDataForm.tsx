import * as React from "react";

import {
	Box,
	Flex,
	Button,
	FormControl,
	FormLabel,
	Input,
	Textarea,
	
	useDisclosure,
	FormHelperText,
} from "@chakra-ui/react";
import { updateTrainingData } from "../../services/knowledgebaseService";
import MD编辑or from "@uiw/react-md-editor";


export const 添加TrainingDataForm = ({
	selectedTrainingData,
	knowledgeBaseId,
	on提交,
}) => {

	const [answer, setAnswer] = React.useState<string>(selectedTrainingData.content || '');
	const [question, setQuestion] = React.useState<string>(selectedTrainingData.title || '');

	const [is提交ting, setIs提交ting] = React.useState<boolean>(false);

	React.useEffect(()=>{
		setAnswer(selectedTrainingData.content)
		setQuestion(selectedTrainingData.title)
		console.log('selectedTrainingData', selectedTrainingData)
	}, [selectedTrainingData])


	const handleAnswerChange = React.useCallback((value) => {
		setAnswer(value)
	}, [])
	const handleQuestionChange = React.useCallback((e) => {
		setQuestion(e.target.value)
	}, [])
	const handle提交 = React.useCallback(async (e) => {
		console.log('submit', answer, question)
		setIs提交ting(true)
		const data = ({
			q: question,
			a: answer,
			_id: selectedTrainingData._id
		});
		await updateTrainingData(knowledgeBaseId, data)
		setIs提交ting(false)
		on提交(data);
	}, [answer, knowledgeBaseId, on提交, question, selectedTrainingData._id])

	return (
		<Box>
			<FormControl>
				<FormLabel fontSize="sm">Title</FormLabel>
				<Input value={question}
					onChange={handleQuestionChange} />
			</FormControl>

			<FormControl mt={6}>
				<FormLabel fontSize="sm">Data</FormLabel>
				<Box data-color-mode="light">
					<MD编辑or height={200} value={answer} preview="edit" onChange={handleAnswerChange} />
				</Box>
				<FormHelperText fontSize="smaller" color="gray.400">
					One of the best option to add training data is using the question and answer format. For example:
					<br />
					<br />
					## What is WebWhiz?
					<br />
					#### WebWhiz allows you to train ChatGPT on your website data and build a chatbot that you can add to your website. 				
				</FormHelperText>
			</FormControl>
			<Flex mt="8" justifyContent="end">
				<Button onClick={handle提交} colorScheme='blue' isLoading={is提交ting}>
					保存
				</Button>
			</Flex>
		</Box>
	);
};
