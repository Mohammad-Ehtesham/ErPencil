import FrontLabel from "./FrontLabel";
import { CARDS_DATA } from "../static/constant";
import AnimatedCard from "../components/AnimatedCard";
import Footer from "../components/Footer";
import InteractiveBackground from "../components/Ui/InteractiveBackground";

const Home = () => {
  return (
    <div className="relative">
      <InteractiveBackground />

      <div className="flex flex-col min-h-screen relative z-10">
        <div className="flex-grow">
          <div className="snap-y snap-mandatory scroll-smooth">
            <div className="w-full h-screen flex flex-col justify-center items-center snap-start">
              <FrontLabel />
            </div>

            {CARDS_DATA.map((card, idx) => (
              <div key={idx} className="snap-start mb-2">
                <AnimatedCard
                  image={card.img}
                  text={card.text}
                  color={card.color}
                  path={card.path}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Home;
