import React, {useState} from "react";
import {Text, useInput} from "ink";
import {PageProps} from "./Page.js";
import FormTextInput from "../components/FormTextInput.js";

export default function InitCloneRepo({back}: PageProps) {
	useInput((input, key) => {
		if (key.ctrl && input === 'b') {
			back()
		}
	})

	const [projectDirectory, setProjectDirectory] = useState<string>();

	return (
		<>
			{!projectDirectory && (
				<FormTextInput title="Project directory" onSubmit={value => setProjectDirectory(value)}/>
			)}
			{projectDirectory && (
				<>
					<Text italic>Typed project directory: <Text color="gray">{projectDirectory}</Text></Text>
				</>
			)}
		</>
	)
}
