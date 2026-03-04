import React from "react";

//include images into your bundle
import Card from "./card";

//create your first component
const Home = () => {
	const cardInfor = 
	[{ imageUrl:"https://www.rpnation.com/gallery/500x300px-image.8685/full?d=1460442694",
		title: "first card" ,
	 description: "But I must explain to you how all this mistaken idea of denouncing pleasure and praising pain was born and I will give you, complete account of the system,",
	 buttonUrl: "Google.com",
	 content: "Google 1" },
	 { imageUrl: "https://www.rpnation.com/gallery/500x300px-image.8685/full?d=1460442694",
		title: "second card" ,
	 description: "But I must explain to you how all this mistaken idea of denouncing pleasure and praising pain was born and I will give you, complete account of the system,",
	 buttonUrl: "Google.com",
	 content: "Google 2" },
	 { imageUrl: "https://www.rpnation.com/gallery/500x300px-image.8685/full?d=1460442694",
		title: "third card" ,
	 description: "But I must explain to you how all this mistaken idea of denouncing pleasure and praising pain was born and I will give you, complete account of the system,",
	 buttonUrl: "Google.com",
	 content: "Google 3" },
	 { imageUrl: "https://www.rpnation.com/gallery/500x300px-image.8685/full?d=1460442694",
		title: "forth card" ,
	 description: "But I must explain to you how all this mistaken idea of denouncing pleasure and praising pain was born and I will give you a complete account of the system,",
	 buttonUrl: "Google.com",
	 content: "Google 4" }
	]
	return (
		<div className="text-center mt-5">
			<div className="container">
				<div className="row">
						{cardInfor.map((cardInformation, index)=>{
							return <div key={index} className="col-12 col-lg-3">
								<Card cardTitle={cardInformation.title}
								cardButtonUrl={cardInformation.buttonUrl}
								cardDescription={cardInformation.description}
								cardButtonContent={cardInformation.content}
								cardImageUrl={cardInformation.imageUrl} />
							</div>
						})}
				</div>
			</div>
		</div>
	)
}
export default Home;