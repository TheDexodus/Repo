import React from "react";
import figlet from "figlet";
import {Box, Text} from "ink";

export default function Logo() {
	return (
		<Box borderColor={"red"} borderStyle="double" justifyContent="center" alignItems="center" width={64}>
			<Text color="green">{figlet.textSync("Repo", { font: 'Small' })}</Text>
		</Box>
	)
}
