import React, {useState} from 'react';
import Logo from "./components/Logo.js";
import {Select} from "@inkjs/ui";
// import FormTextInput from "./components/FormTextInput.js";
// import Confirmation from "./components/Confirmation.js";
import {Box, Text} from 'ink';
import InitCloneRepo from "./pages/InitCloneRepo.js";

export default function App() {
	// const [selected, setSelected] = React.useState<boolean>(false);
	// const [wantedMakeSomethings, setWantedMakeSomethings] = React.useState<boolean>(false);
	const [page, setPage] = useState<string>()
	const [pageSelected, setPageSelected] = useState<boolean>(false);

	const back = () => {
		setPageSelected(false);
		setPage(undefined);
	}

	return (
		<>
			<Logo/>
			{!page && (
				<Box marginLeft={1} flexDirection="column">
					<Text color="yellowBright">What do you want make?</Text>
					<Select options={[
						{label: "Initialize clone repository", value: "init-clone-repository"},
						{label: "Pull commits", value: "pull-commits"},
						{label: "Push commits", value: "push-commits"},
					]} onChange={value => {
						setPageSelected(true)
						setTimeout(() => setPage(value), 1000)
					}} isDisabled={pageSelected}/>
				</Box>
			)}
			{page === "init-clone-repository" && <InitCloneRepo back={back}/>}
		</>
	);
}
