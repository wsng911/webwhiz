import { Box, Flex, Spinner } from '@chakra-ui/react'
import React from 'react'
import { ChatSession, ChatSessionPagination } from '../../types/knowledgebase.type'
import { Paginator } from '../../widgets/Paginator/Paginator'
import { ChatListItem } from './ChatListItem'

type ChatListProps = {
    isChatListLoading: boolean;
    chatSessionsPage?: ChatSessionPagination;
    selectedChat?: ChatSession;
    onPageChange: (page: number) => void;
    onSelectChat: (chatSession: ChatSession) => void;
    updateChatSessionRead状态: (chatId: string, isUnread: boolean) => void
    on删除Chat: (chatId: string) => void
}

export const ChatList = ({ isChatListLoading, chatSessionsPage, selectedChat, onPageChange, onSelectChat, updateChatSessionRead状态, on删除Chat }: ChatListProps) => {

    return (
        <Box w="450px" pos="relative" display={'flex'} flexDirection={'column'} justifyContent={'space-between'} borderRight="1px"
            borderColor="gray.200">
            {
                isChatListLoading && !chatSessionsPage?.results.length && <Flex
                    pos="absolute"
                    align="center"
                    justify="center"
                    top={0}
                    bottom={0}
                    right={0}
                    left={0}
                    bg="whiteAlpha.700"
                    zIndex={10}
                >
                    <Spinner />
                </Flex>
            }

            <Box
                overflowY="auto"
                overflowX="hidden"
                h={'100%'}
            >
                <Flex direction="column">
                    {
                        chatSessionsPage?.results
                            .filter((chatSession) => chatSession.latestMessage)
                            .map((chatSession) => (
                                <ChatListItem
                                    key={chatSession._id}
                                    isSelected={selectedChat?._id === chatSession._id}
                                    chatSessionData={chatSession}
                                    onSelectChat={() => onSelectChat(chatSession)}
                                    updateChatSessionRead状态={updateChatSessionRead状态}
                                    on删除Chat={on删除Chat}
                                />
                            ))
                    }
                </Flex>
            </Box>
            {chatSessionsPage?.pages && chatSessionsPage.pages > 1 ? <Box
                bg="white"
                borderTop="1px"
                borderColor="gray.200"
                justifyContent="end"
                display={'flex'}
                alignItems={'center'}
                minH={'66.5px'}
            >
                <Paginator onPageChange={onPageChange} pageRangeDisplayed={5} pageCount={chatSessionsPage.pages || 1} />
            </Box> : null}
        </Box >
    )
}