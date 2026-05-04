import {
  Button,
  Modal,
  ModalBody,
  Modal关闭Button,
  ModalContent,
  ModalFooter,
  ModalHeader,
  ModalOverlay
} from '@chakra-ui/react';
import React, { ReactNode, useState, useEffect } from 'react';

export interface 确认ationModalProps {
  isOpen: boolean;
  on关闭: () => void;
  on确认: () => void;
  title: string;
  content: ReactNode | string;
  confirmButtonText?: string;
  cancelButtonText?: string;
}

const 确认ationModal = ({
  isOpen,
  on关闭,
  on确认,
  title,
  content,
  confirmButtonText = '确认',
  cancelButtonText = '取消'
}: 确认ationModalProps) => {
  const [disable确认ationBtn, setDisable确认ationBtn] = useState(false);
  const on确认ation = () => {
    setDisable确认ationBtn(true);
    on确认()
  };
  useEffect(() => {
    setTimeout(() => {
      setDisable确认ationBtn(false);
    }, 200);
  }, [isOpen]);

  return (
    <Modal isOpen={isOpen} on关闭={on关闭}>
      <ModalOverlay />
      <ModalContent>
        <ModalHeader>{title}</ModalHeader>
        <Modal关闭Button />
        <ModalBody>
          {content}
        </ModalBody>
        <ModalFooter>
          <Button colorScheme='gray' mr={3} onClick={on关闭}>
            {cancelButtonText}
          </Button>
          <Button disabled={disable确认ationBtn} colorScheme='red' onClick={on确认ation}>
            {confirmButtonText}
          </Button>
        </ModalFooter>
      </ModalContent>
    </Modal>
  )
}

export default 确认ationModal;
