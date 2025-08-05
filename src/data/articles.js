import React from "react";

function article_1() {
	return {
		date: "Jan 2024 – Present | Kochi, India",
		title: "Software Engineer at Experion Technologies",
		description:
			"Led the frontend migration of a legacy VB6 application to Angular 18 for Backroads (USA), building responsive scheduling interfaces using AG Grid and Syncfusion. Developed scalable modules and user flows for BAYADA's nurse recruitment platform (USA), improving performance by 30% and onboarding flow by 70%.Collaborated with cross-functional teams to integrate REST APIs and conduct unit testing using Jest with 100% code coverage.",
		style: `
				.article-content {
					display: flex;
					flex-direction: column;
					align-items: center;
				}

				.randImage {
					align-self: center;
					outline: 2px solid red;
				}
				`,
		body: (
			<React.Fragment>
				<div className="article-content">
					<div className="paragraph">Content of article 1</div>
					<img
						src="https://picsum.photos/200/300"
						alt="random"
						className="randImage"
					/>
				</div>
			</React.Fragment>
		),
	};
}

function article_2() {
	return {
		date: "Sep 2022 – Jan 2024 | Kochi, India",
		title: "Associate Software Engineer – Experion Technologies",
		description:
			"Built dashboards, ticketing system, and configuration controls in the Ezylink Financial Integration platform for ABCis (Australia) using React and Java Spring Boot.Handled backend-frontend communication, implemented notifications and audit logs, and improved UX using PrimeNG and DevExpress components.",
		style: ``,
		body: (
			<React.Fragment>
				<h1>Content of article 2</h1>
			</React.Fragment>
		),
	};
}

function article_3() {
	return {
		date: "Dec 2020 – Dec 2021 | Kannur, India",
		title: "UI Designer – Deepflow Technologies",
		description:
			"Designed intuitive UI for the Farmer’s Assist app, offering personalized crop support and real-time agri-consultations for a government-backed project.",
		style: ``,
		body: (
			<React.Fragment>
				<h1>Content of article 3</h1>
			</React.Fragment>
		),
	};
}

const myArticles = [article_1, article_2, article_3];

export default myArticles;
