import * as React from "react";
import {
	Box,
	Flex,
	HStack,
	Heading,
	VStack,
} from "@chakra-ui/react";
import {
	Route,
	NavLink,
	Switch as RouterSwitch,
} from "react-router-dom";

import styles from "./设置.module.scss";


import { 设置Subscription } from "../设置Subscription/设置Subscription";
import { 设置General } from "../设置General/设置General";

export const 设置 = () => {
	return (
		<Box
			w="100%"
			p="6"
			shadow="sm"
			h="100%"
			position="relative"
			overflow="auto"
		>
			<VStack w="100%" spacing="10" maxW="1200px">
				<Flex
					shrink={0}
					w="100%"
					direction="column"
					justifyContent="space-between"
				>
					<Flex width="100%" mb="8">
						<Heading fontSize="30">设置</Heading>
					</Flex>
					<Box width="100%" height="300px">
						<HStack spacing="0" mb="9">
							<NavLink class名称={styles.nav} activeClass名称={styles.activeNav} to="/app/settings/subscription/">Subscription</NavLink>
							<NavLink class名称={styles.nav} activeClass名称={styles.activeNav} to="/app/settings/general/">General</NavLink>
						</HStack>
						<RouterSwitch>
							<Route path="/app/settings/subscription/">
								<设置Subscription />
							</Route>
							<Route path="/app/settings/general/">
								<设置General />
							</Route>
							<设置Subscription />
						</RouterSwitch>
					</Box>
				</Flex>
			</VStack>
		</Box>
	);
};
