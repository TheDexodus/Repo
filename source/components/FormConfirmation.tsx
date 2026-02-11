import React from 'react';
import {Box, Text, useInput} from 'ink';
import {getFormHeight, getFormWidth} from "../utils/formSizer.js";

interface Props {
	title?: string;
	onSelect?: (value: boolean) => void;
	maxWidth?: number;
	defaultValue?: boolean;
}

export default function FormConfirmation({title = '', onSelect = () => {}, maxWidth = 32, defaultValue = true}: Props) {
	const [confirmed, setConfirmed] = React.useState<boolean>(defaultValue);

	useInput((_input, key) => {
		if (key.leftArrow) {
			setConfirmed(true)
		}

		if (key.rightArrow) {
			setConfirmed(false)
		}

		if (key.return) {
			onSelect(confirmed)
		}
	})


	return (
		<Box height={getFormHeight(title, maxWidth)} width={getFormWidth(title, maxWidth)} flexDirection="column" borderStyle="round">
			<Text>{title}</Text>
			<Box flexDirection="row">
				<Box height={3} width="50%" borderStyle="round" borderColor={confirmed ? "white" : "gray"}>
					<Text bold={confirmed}>Yes</Text>
				</Box>
				<Box height={3} width="50%" borderStyle="round" borderColor={!confirmed ? "white" : "gray"}>
					<Text bold={!confirmed}>No</Text>
				</Box>
			</Box>
		</Box>
	);
}
