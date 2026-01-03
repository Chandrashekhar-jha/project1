const Hero = () => {
    return (
        <main className="hero container"> 
            <div className="hero-content">
                <h1>YOUR FEET DESERVE THE BEST</h1>
                <p>Experience comfort and style with our premium footwear collection.Let's change the world one step at a time. Move one step forward towards a better tomorrow.
                </p>

                <div className="hero-btn">
                    <button>Shop Now !</button>
                    <button className="secondary-btn">Category</button>
                </div>


                <div className="shopping">
                    <p>Also Available On</p>


                    <div className="brand-icons">
                        <img src="/amazon.png" alt="amazon" />
                        <img src="/flipkart.png" alt="flipkart" />
                    </div>

                </div>



            </div>
            <div className="hero-image">
                <img src="/shoe_image.png" alt="hero-image" />
            </div>
        </main>
    )
};

export default Hero;
