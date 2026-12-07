import { Child } from "./child";

export const Parent = () => (
	<div className="transitive">
		<Child />
	</div>
);
