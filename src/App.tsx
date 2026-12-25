import { Presentation } from "./components/Presentation/Presentation";
import { RebeldiaLuxo } from "./components/RebeldiaLuxo/RebeldiaLuxo";
import { PortfolioCarousel } from "./components/PortfolioCarousel/PortfolioCarousel";
import { Footer } from "./components/Footer/Footer";

function App() {
  return (
    <>
      <main>
        <Presentation />
        <RebeldiaLuxo />
        <PortfolioCarousel />
        <Footer />
      </main>
    </>
  );
}

export default App;