import React from 'react';
import {Box, Text} from 'ink';
import {getFormHeight, getFormWidth} from "../utils/formSizer.js";
import {TextInput} from "@inkjs/ui";

interface Props {
	title?: string,
	maxWidth?: number,
	placeholder?: string,
	defaultValue?: string,
	onChange?: (value: string) => void,
	onSubmit?: (value: string) => void,
}

export default function FormTextInput({title = '', maxWidth = 32,  placeholder = '', defaultValue = '', onChange = () => {}, onSubmit = () => {}}: Props) {
	return (
		<Box height={getFormHeight(title, maxWidth)} width={getFormWidth(title, maxWidth)} flexDirection="column" borderStyle="round">
			<Text>{title}</Text>
			<Box borderStyle="single">
				<TextInput placeholder={placeholder} onChange={onChange} defaultValue={defaultValue} onSubmit={onSubmit}/>
			</Box>
		</Box>
	)
}
