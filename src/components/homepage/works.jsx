import React from "react";
import { faBriefcase } from "@fortawesome/free-solid-svg-icons";

import Card from "../common/card";

import "./styles/works.css";

const Works = () => {
	return (
		<div className="works">
			<Card
				icon={faBriefcase}
				title="Work"
				body={
					<div className="works-body">
						<div className="work">
							<img
								src="./experion.png"
								alt="facebook"
								className="work-image"
							/>
							<div className="work-title">Experion Technologies</div>
							<div className="work-subtitle">
								Software Engineer
							</div>
							<div className="work-duration">2022 - Present</div>
						</div>

						<div className="work">
							<img
								src="./deepflow.jpg"
								alt="twitter"
								className="work-image"
							/>
							<div className="work-title">DeepFlow Technologies</div>
							<div className="work-subtitle">
								UI Designer
							</div>
							<div className="work-duration">2020 - 2022</div>
						</div>
					</div>
				}
			/>
		</div>
	);
};

export default Works;
