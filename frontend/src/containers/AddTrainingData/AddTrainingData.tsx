import * as React from "react";

import {
	Box,
	Flex,
	useToast,
	Button,
	FormControl,
	FormLabel,
	Input,
	Textarea,
	Modal,
	ModalBody,
	Modal关闭Button,
	ModalContent,
	ModalHeader,
	ModalOverlay,

	useDisclosure,
	FormHelperText,
} from "@chakra-ui/react";
import { FiPlus } from 'react-icons/fi';
import { addTrainingData } from "../../services/knowledgebaseService";
import MD编辑or from '@uiw/react-md-editor';


export const 添加TrainingData = ({
	initialAnswer,
	initialQuestion,
	on提交,
	knowledgeBaseId
}) => {

	const { isOpen, onOpen, on关闭 } = useDisclosure()
	const toast = useToast();

	const initialRef = React.useRef(null)
	const finalRef = React.useRef(null)

	const [answer, setAnswer] = React.useState<string>('');
	const [question, setQuestion] = React.useState<string>('');

	const [is提交ting, setIs提交ting] = React.useState<boolean>(false);


	const handleAnswerChange = React.useCallback((value) => {
		setAnswer(value);
	}, [])
	const handleQuestionChange = React.useCallback((e) => {
		setQuestion(e.target.value)
	}, [])
	const handle提交 = React.useCallback(async (e) => {
		try {
			setIs提交ting(true)
			const data = ({
				q: question,
				a: answer
			});
			const response = await addTrainingData(knowledgeBaseId, data)
			setAnswer('');
			setQuestion('');
			on提交(response.data);
			on关闭()
		} catch (error) {
			const errorData = error?.response?.data?.message
			toast({
				title:  (errorData) || 'Oops! Something went wrong',
				status: "error",
				isClosable: true,
			});
		} finally {
			setIs提交ting(false)
		}
	}, [question, answer, knowledgeBaseId, on提交, on关闭, toast])

	return (
		<Box>
			<Box>
				<Button leftIcon={<FiPlus />} onClick={onOpen} colorScheme='blue'>添加 data</Button>
			</Box>
			<Modal
				initialFocusRef={initialRef}
				finalFocusRef={finalRef}
				isOpen={isOpen}
				on关闭={on关闭}
				size="5xl"
			>
				<ModalOverlay />
				<ModalContent>
					<ModalHeader>添加 new training data</ModalHeader>
					<Modal关闭Button />
					<ModalBody pb={6}>
						<FormControl>
							<FormLabel fontSize="sm">Title</FormLabel>
							<Input ref={initialRef} value={question}
								onChange={handleQuestionChange} placeholder='Title' />
						</FormControl>

						<FormControl mt={6}>
							<FormLabel fontSize="sm">Data</FormLabel>
							<Box data-color-mode="light">
								<MD编辑or height={300} value={answer} preview="edit" onChange={handleAnswerChange} />
							</Box>
							<FormHelperText fontSize="smaller" color="gray.400">
								One of the best option to add training data is using the question and answer format. For example:
								<br />
								<br />
								## What is WebWhiz?
								<br />
								#### WebWhiz allows you to train ChatGPT on your website data and build a chatbot that you can add to your website. 				
								<br />
								## How can I contact support?
								<br />
								#### You can contact support by using the offline message feature on our website. 
							</FormHelperText>
						</FormControl>
						<Flex mt="8" justifyContent="end">
							<Button onClick={on关闭} mr={3}>取消</Button>
							<Button onClick={handle提交} colorScheme='blue' isLoading={is提交ting}>
								保存
							</Button>
						</Flex>
					</ModalBody>
				</ModalContent>
			</Modal>
		</Box>
	);
};
