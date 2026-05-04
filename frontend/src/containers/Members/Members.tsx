import {
  Badge,
  Box,
  Flex,
  Button,
  IconButton,
  List,
  ListItem,
  Menu,
  MenuButton,
  MenuItem,
  MenuList,
  useDisclosure,
  useToast,
  Text,
} from '@chakra-ui/react';
import React, { useCallback, useState } from 'react';
import { 删除Icon } from '../../components/Icons/删除Icon';
import { 编辑Icon } from '../../components/Icons/编辑Icon';
import { User添加Icon } from '../../components/Icons/User添加Icon';
import { UserIcon } from '../../components/Icons/UserIcon';
import { ThreeDotIcon } from '../../components/Icons/ThreeDotIcon';
import { use确认ation } from '../../providers/providers';
import { deleteUser, InviteUserParams } from '../../services/userServices';
import Member添加Modal from '../Member添加Modal/Member添加Modal';
import { CurrentUser } from '../../services/appConfig';

interface MembersProps {
  participants: InviteUserParams[];
  chatBotId: string;
  on添加Participant: (data: InviteUserParams) => void;
  on删除Participant: (id: string) => void;
}

const Members = (props: MembersProps) => {
  const { isOpen, onOpen, on关闭 } = useDisclosure();
  const { show确认ation } = use确认ation();
  const [user, setUser] = useState<InviteUserParams>();
  const toast = useToast();
  const on删除User = useCallback(
    async (id?: string) => {
      if (!id) {
        toast({
          title: `Revoke an invite currently unavailable.`,
          status: 'error',
          isClosable: true,
        });
        return;
      }
      try {
        await deleteUser(props.chatBotId, id);
        toast({
          title: `User have been updated successfully`,
          status: 'success',
          isClosable: true,
        });
        props.on删除Participant(id);
      } catch (error) {
        toast({
          title: `Oops! Something went wrong`,
          status: 'error',
          isClosable: true,
        });
      }
    },
    [props, toast],
  );

  return (
    <Box maxWidth="800px">
      <Box display="flex" justifyContent="end" mb="8">
        <Button
          leftIcon={<User添加Icon />}
          onClick={() => {
            setUser(undefined);
            onOpen();
          }}
          colorScheme="blue"
        >
          添加 Members
        </Button>
      </Box>
      <List spacing={4}>
        {props.participants.map((item) => {
          const isOwner = item.id === CurrentUser.get()._id;
          return (
            <ListItem
              position="relative"
              key={item.id}
              display="flex"
              justifyContent="space-between"
              alignItems={'center'}
            >
              <Flex alignItems="center" color="gray.500">
                <UserIcon color="gray.500" />
                <Text fontSize="sm" color="gray.600" marginLeft="6px">
                  {item.email || item.id}
                </Text>
              </Flex>
              <Box display={'flex'} alignItems={'center'}>
                <Badge
                  mr={'20px'}
                  px={'12px'}
                  fontSize="12px"
                  textTransform={'capitalize'}
                  colorScheme={
                    item.role === 'admin'
                      ? 'green'
                      : item.role === 'editor'
                      ? 'yellow'
                      : 'red'
                  }
                  h={'18px'}
                  fontWeight="500"
                  variant={'subtle'}
                  alignItems="center"
                >
                  {item.role}
                </Badge>
                <Menu placement={'bottom-end'}>
                  <MenuButton
                    as={IconButton}
                    aria-label="Options"
                    icon={<ThreeDotIcon />}
                    variant="outline"
                    boxSize={'28px'}
                    minWidth={0}
                    opacity={isOwner ? 0 : 1}
                    visibility={isOwner ? 'hidden' : 'visible'}
                    onClick={(e) => {
                      e.stopPropagation();
                    }}
                  />
                  <MenuList p={1} minW="140px" color="gray.600">
                    <MenuItem
                      fontSize={14}
                      borderRadius={6}
                      icon={<编辑Icon />}
                      onClick={(e) => {
                        e.stopPropagation();
                        setUser(item);
                        setTimeout(() => {
                          onOpen();
                        }, 50);
                      }}
                    >
                      编辑 role
                    </MenuItem>
                    <MenuItem
                      fontSize={14}
                      borderRadius={6}
                      icon={<删除Icon />}
                      onClick={(e) => {
                        e.stopPropagation();
                        show确认ation(true, {
                          title: '删除 Chat',
                          content: 'Are you sure you want to delete this user?',
                          confirmButtonText: '删除',
                          on关闭: () => show确认ation(false),
                          on确认: () => {
                            on删除User(item.id);
                            show确认ation(false);
                          },
                        });
                      }}
                    >
                      删除 user
                    </MenuItem>
                  </MenuList>
                </Menu>
              </Box>
            </ListItem>
          );
        })}
      </List>
      <Member添加Modal
        user={user}
        chatBotId={props.chatBotId}
        isOpen={isOpen}
        on关闭={() => {
          setUser(undefined);
          on关闭();
        }}
        on添加Participant={props.on添加Participant}
      />
    </Box>
  );
};
export default Members;
