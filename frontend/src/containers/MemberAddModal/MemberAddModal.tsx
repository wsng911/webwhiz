import {
  Button,
  FormControl,
  FormLabel,
  Input,
  Modal,
  ModalBody,
  Modal关闭Button,
  ModalContent,
  ModalFooter,
  ModalHeader,
  ModalOverlay,
  Select,
  useToast,
  Text,
} from '@chakra-ui/react';
import { useFormik } from 'formik';
import React from 'react';
import { inviteUser, InviteUserParams } from '../../services/userServices';
import { object, string } from 'yup';

interface Member添加ModalProps {
  isOpen: boolean;
  on关闭: () => void;
  chatBotId: string;
  on添加Participant: (data: InviteUserParams) => void;
  user?: InviteUserParams;
}

export const Member添加Modal = ({
  isOpen,
  on关闭,
  chatBotId,
  on添加Participant,
  user,
}: Member添加ModalProps) => {
  let validationSchema = object().shape({
    email: string().email().required(),
  });
  const toast = useToast();
  const formik = useFormik<InviteUserParams>({
    initialValues: {
      email: user?.email || '',
      role: user?.role || 'admin',
      id: user?.id
    },
    enableReinitialize: true,
    validationSchema,
    validateOnMount: true,
    on提交: async (values) => {
      try {
        await inviteUser(chatBotId, values);
        toast({
          title: `User have been updated successfully`,
          status: 'success',
          isClosable: true,
        });
        on添加Participant(values);
        on关闭();
      } catch (error) {
        toast({
          title: `Oops! Something went wrong`,
          status: 'error',
          isClosable: true,
        });
      }
    },
  });
  return (
    <Modal isOpen={isOpen} on关闭={on关闭} isCentered size="lg">
      <ModalOverlay />
      <ModalContent as={'form'} on提交={(e: any) => formik.handle提交(e)}>
        <ModalHeader>
          <Text>{formik.values.id ? '编辑 Member' : 'Invite Members'}</Text>
          <Text fontSize="15px" color="gray.600" fontWeight="500" mt="2">
            Assign roles & define access privileges for new team members to
            manage chatbot settings and functions.
          </Text>
        </ModalHeader>
        <Modal关闭Button />
        <ModalBody>
          <FormControl mb={'4'} isRequired>
            <FormLabel fontSize="sm" color="gray.500">
              邮箱
            </FormLabel>
            <Input
              disabled={!!formik.values.id}
              placeholder={'name@example.com'}
              type="email"
              name={'email'}
              value={formik.values.email}
              onChange={formik.handleChange}
            />
          </FormControl>
          <FormControl>
            <FormLabel fontSize="sm" color="gray.500">
              Access level
            </FormLabel>
            <Select
              cursor="pointer"
              defaultValue={formik.values.role}
              onChange={(e) => formik.setFieldValue('role', e.target.value)}
            >
              <option value="admin">Admin</option>
              <option value="editor">编辑or</option>
              <option value="reader">Reader</option>
            </Select>
          </FormControl>
        </ModalBody>
        <ModalFooter>
          <Button
            type="button"
            colorScheme="ghost"
            variant={'blue'}
            mr={3}
            onClick={on关闭}
          >
            关闭
          </Button>
          <Button
            disabled={!formik.isValid || formik.is提交ting}
            isLoading={formik.is提交ting}
            type={'submit'}
            variant="solid"
            colorScheme="blue"
          >
            {formik.values.id ? 'Update' : 'Send invite'}
          </Button>
        </ModalFooter>
      </ModalContent>
    </Modal>
  );
};

export default Member添加Modal;
