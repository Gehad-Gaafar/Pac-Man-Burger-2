// src/App.js
import React, { useState } from "react";
import styled from "styled-components";

// Ingredient lists and images (replace URLs as needed)
const VEGGIES = [
  { name: "Lettuce", img: "https://i.imgur.com/O4Yw2bE.png" },
  { name: "Tomato", img: "https://i.imgur.com/Ef4QjDy.png" },
  { name: "Pickles", img: "https://i.imgur.com/NkJj1kZ.png" },
];
const PROTEINS = [
  { name: "Spicy Crispy Chicken", img: "https://i.imgur.com/BzXn6NI.png" },
  { name: "Beef Burger", img: "https://i.imgur.com/ZiQv6Jv.png" },
  { name: "Crispy Chicken", img: "https://i.imgur.com/BzXn6NI.png" },
  { name: "Grilled Chicken", img: "https://i.imgur.com/6khA6wI.png" },
];
const TOPPINGS = [
  { name: "American Cheese", img: "https://i.imgur.com/1b3k5BV.png" },
  { name: "Crispy Onion", img: "https://i.imgur.com/2sWw7fJ.png" },
  { name: "Caramelized Onion", img: "https://i.imgur.com/2sWw7fJ.png" },
  { name: "Fried Mozzarella Sticks", img: "https://i.imgur.com/z7mYw2v.png" },
  { name: "Mushroom", img: "https://i.imgur.com/Z9yQvKf.png" },
  { name: "Beef Bacon", img: "https://i.imgur.com/WU1b3kB.png" },
  { name: "Grilled Onion", img: "https://i.imgur.com/2sWw7fJ.png" },
  { name: "Smoked Turkey", img: "https://i.imgur.com/Hm1Xn9C.png" },
  { name: "Smoked Beef", img: "https://i.imgur.com/WU1b3kB.png" },
];
const SAUCES = [
  { name: "Cheddar (Mild)" },
  { name: "Cheddar (Spicy)" },
  { name: "Boston Sauce" },
  { name: "Hot Sauce" },
  { name: "Demi-Glace" },
  { name: "Ranch" },
  { name: "Buffalo" },
  { name: "Sweet Chili" },
  { name: "Honey Mustard" },
  { name: "BBQ" },
  { name: "Hickory BBQ" },
  { name: "Texas Sauce" },
  { name: "Thousand Island" },
  { name: "Ketchup" },
  { name: "Mayo" },
  { name: "Mustard" },
];
const PACMAN_CHEF = "https://pngimg.com/uploads/pacman/pacman_PNG27.png";
const BREAD_BOTTOM = "https://i.imgur.com/FjK82Jp.png";
const BREAD_TOP = "https://i.imgur.com/5UuFZtW.png";
const JALAPENO_IMG = "https://i.imgur.com/VnBWkB9.png";

const STAGES = [
  "bread",
  "veggies",
  "protein",
  "toppings",
  "jalapenos",
  "sauces",
  "topbun",
  "finish"
];

// Styled Components
const Container = styled.div`
  max-width: 500px;
  margin: 30px auto;
  padding: 24px;
  background: #f8f8ff;
  border-radius: 20px;
  box-shadow: 0 2px 12px #d1e3ff80;
  font-family: 'Segoe UI', Arial, sans-serif;
`;
const Title = styled.h1`
  text-align: center;
  color: #ffb347;
`;
const StageTitle = styled.h2`
  color: #4287f5;
  text-align: center;
`;
const ButtonRow = styled.div`
  display: flex;
  justify-content: center;
  gap: 12px;
  margin-top: 24px;
  flex-wrap: wrap;
`;
const IngredientButton = styled.button`
  background: ${(props) => (props.selected ? "#ffb347" : "#f0f0f0")};
  border: 2px solid #4287f5;
  border-radius: 10px;
  padding: 10px 18px;
  margin: 6px;
  font-size: 1rem;
  cursor: pointer;
  transition: background 0.2s;
  display: flex;
  align-items: center;
  gap: 8px;
  position: relative;
  &:hover .hover-img {
    display: block;
  }
`;
const IngredientImg = styled.img`
  width: 30px;
  height: 30px;
  border-radius: 7px;
  margin-right: 6px;
`;
const NavButton = styled.button`
  background: #4287f5;
  color: white;
  border: none;
  border-radius: 8px;
  padding: 10px 24px;
  font-size: 1rem;
  cursor: pointer;
  margin: 0 10px;
  &:disabled {
    background: #bfcfff;
    cursor: not-allowed;
  }
`;
const PacManChef = styled.div`
  text-align: center;
  margin-bottom: 10px;
  margin-top: 8px;
`;
const ShowName = styled.div`
  text-align: center;
  color: #333;
  margin: 10px 0 20px 0;
  font-size: 1.1rem;
  min-height: 22px;
`;
const WhatsAppButton = styled.a`
  background: #25d366;
  color: white;
  padding: 12px 28px;
  border-radius: 10px;
  text-decoration: none;
  font-weight: bold;
  font-size: 1.1rem;
  display: block;
  text-align: center;
  margin-top: 20px;
`;
const BurgerStack = styled.div`
  margin: 0 auto 24px auto;
  min-height: 240px;
  display: flex;
  flex-direction: column-reverse;
  align-items: center;
  gap: 2px;
`;
const LayerImg = styled.img`
  width: 180px;
  margin: 2px 0;
`;

function App() {
  const [stage, setStage] = useState(0);
  const [selections, setSelections] = useState({
    veggies: [],
    protein: "",
    toppings: [],
    jalapenos: null,
    sauces: []
  });
  const [showName, setShowName] = useState("");
  const [burgerLayers, setBurgerLayers] = useState([BREAD_BOTTOM]);

  // Navigation
  const handleNext = () => {
    setStage(stage + 1);
    if (STAGES[stage] === "veggies") {
      setBurgerLayers((prev) => [
        ...prev,
        ...selections.veggies.map((v) => VEGGIES.find((i) => i.name === v)?.img)
      ]);
    }
    if (STAGES[stage] === "protein" && selections.protein) {
      setBurgerLayers((prev) => [
        ...prev,
        PROTEINS.find((i) => i.name === selections.protein)?.img
      ]);
    }
    if (STAGES[stage] === "toppings") {
      setBurgerLayers((prev) => [
        ...prev,
        ...selections.toppings.map((t) => TOPPINGS.find((i) => i.name === t)?.img)
      ]);
    }
    if (STAGES[stage] === "jalapenos" && selections.jalapenos) {
      setBurgerLayers((prev) => [...prev, JALAPENO_IMG]);
    }
    if (STAGES[stage] === "topbun") {
      setBurgerLayers((prev) => [...prev, BREAD_TOP]);
    }
  };
  const handleBack = () => {
    if (stage > 0) {
      let newSelections = { ...selections };
      switch (STAGES[stage]) {
        case "veggies":
          newSelections.veggies = [];
          break;
        case "protein":
          newSelections.protein = "";
          break;
        case "toppings":
          newSelections.toppings = [];
          break;
        case "jalapenos":
          newSelections.jalapenos = null;
          break;
        case "sauces":
          newSelections.sauces = [];
          break;
        default:
          break;
      }
      setSelections(newSelections);
      setShowName("");
      setStage(stage - 1);
      setBurgerLayers([BREAD_BOTTOM]);
      // Rebuild layers up to previous stage
      if (stage - 1 >= 1) {
        if (newSelections.veggies.length)
          setBurgerLayers((prev) => [...prev, ...newSelections.veggies.map((v) => VEGGIES.find((i) => i.name === v)?.img)]);
        if (newSelections.protein)
          setBurgerLayers((prev) => [...prev, PROTEINS.find((i) => i.name === newSelections.protein)?.img]);
        if (newSelections.toppings.length)
          setBurgerLayers((prev) => [...prev, ...newSelections.toppings.map((t) => TOPPINGS.find((i) => i.name === t)?.img)]);
        if (newSelections.jalapenos)
          setBurgerLayers((prev) => [...prev, JALAPENO_IMG]);
      }
    }
  };

  // Selection handlers
  const toggleSelection = (type, item) => {
    if (type === "veggies" || type === "toppings" || type === "sauces") {
      setSelections((prev) => ({
        ...prev,
        [type]: prev[type].includes(item)
          ? prev[type].filter((i) => i !== item)
          : [...prev[type], item]
      }));
    } else if (type === "protein") {
      setSelections((prev) => ({ ...prev, protein: item }));
    }
    setShowName(item);
  };
  const handleJalapenos = (choice) => {
    setSelections((prev) => ({ ...prev, jalapenos: choice }));
    setShowName(choice ? "Jalapeños: Yes" : "Jalapeños: No");
  };
  const handleRestart = () => {
    setStage(0);
    setSelections({
      veggies: [],
      protein: "",
      toppings: [],
      jalapenos: null,
      sauces: []
    });
    setShowName("");
    setBurgerLayers([BREAD_BOTTOM]);
  };

  // Order summary/link
  const burgerSummary = `Here is my order:
Bread (Bottom Bun)
Veggies: ${selections.veggies.length ? selections.veggies.join(", ") : "None"}
Protein: ${selections.protein || "None"}
Toppings: ${selections.toppings.length ? selections.toppings.join(", ") : "None"}
Jalapeño: ${selections.jalapenos === null ? "None" : selections.jalapenos ? "Yes" : "No"}
Sauces: ${selections.sauces.length ? selections.sauces.join(", ") : "None"}
Top Bun`;
  const whatsappUrl = `https://wa.me/201005378638?text=${encodeURIComponent(burgerSummary)}`;

  // Staged UI
  const renderStage = () => {
    switch (STAGES[stage]) {
      case "bread":
        return (
          <>
            <PacManChef>
              <img src={PACMAN_CHEF} alt="Pac-Man Chef" style={{ width: 64, height: 64 }} />
            </PacManChef>
            <StageTitle>Bread (Bottom Bun)</StageTitle>
            <ShowName>Bread is fixed for every burger!</ShowName>
          </>
        );
      case "veggies":
        return (
          <>
            <StageTitle>Choose your Veggies</StageTitle>
            <ShowName>{showName}</ShowName>
            <ButtonRow>
              {VEGGIES.map((veg) => (
                <IngredientButton
                  key={veg.name}
                  selected={selections.veggies.includes(veg.name)}
                  onClick={() => toggleSelection("veggies", veg.name)}
                  onMouseEnter={() => setShowName(veg.name)}
                  onMouseLeave={() => setShowName("")}
                >
                  <IngredientImg src={veg.img} alt={veg.name} />
                  {veg.name}
                </IngredientButton>
              ))}
            </ButtonRow>
          </>
        );
      case "protein":
        return (
          <>
            <StageTitle>Choose your Protein</StageTitle>
            <ShowName>{showName}</ShowName>
            <ButtonRow>
              {PROTEINS.map((prot) => (
                <IngredientButton
                  key={prot.name}
                  selected={selections.protein === prot.name}
                  onClick={() => toggleSelection("protein", prot.name)}
                  onMouseEnter={() => setShowName(prot.name)}
                  onMouseLeave={() => setShowName("")}
                >
                  <IngredientImg src={prot.img} alt={prot.name} />
                  {prot.name}
                </IngredientButton>
              ))}
            </ButtonRow>
          </>
        );
      case "toppings":
        return (
          <>
            <StageTitle>Choose your Toppings</StageTitle>
            <ShowName>{showName}</ShowName>
            <ButtonRow>
              {TOPPINGS.map((top) => (
                <IngredientButton
                  key={top.name}
                  selected={selections.toppings.includes(top.name)}
                  onClick={() => toggleSelection("toppings", top.name)}
                  onMouseEnter={() => setShowName(top.name)}
                  onMouseLeave={() => setShowName("")}
                >
                  <IngredientImg src={top.img} alt={top.name} />
                  {top.name}
                </IngredientButton>
              ))}
            </ButtonRow>
          </>
        );
      case "jalapenos":
        return (
          <>
            <StageTitle>Jalapeño?</StageTitle>
            <ShowName>{showName}</ShowName>
            <ButtonRow>
              <IngredientButton
                selected={selections.jalapenos === true}
                onClick={() => handleJalapenos(true)}
                onMouseEnter={() => setShowName("Jalapeños: Yes")}
                onMouseLeave={() => setShowName("")}
              >
                <IngredientImg src={JALAPENO_IMG} alt="Jalapeño" />
                Yes
              </IngredientButton>
              <IngredientButton
                selected={selections.jalapenos === false}
                onClick={() => handleJalapenos(false)}
                onMouseEnter={() => setShowName("Jalapeños: No")}
                onMouseLeave={() => setShowName("")}
              >
                No
              </IngredientButton>
            </ButtonRow>
          </>
        );
      case "sauces":
        return (
          <>
            <StageTitle>Choose your Sauces</StageTitle>
            <ShowName>{showName}</ShowName>
            <ButtonRow style={{ flexWrap: "wrap", justifyContent: "flex-start" }}>
              {SAUCES.map((sauce) => (
                <IngredientButton
                  key={sauce.name}
                  selected={selections.sauces.includes(sauce.name)}
                  onClick={() => toggleSelection("sauces", sauce.name)}
                  onMouseEnter={() => setShowName(sauce.name)}
                  onMouseLeave={() => setShowName("")}
                  style={{ minWidth: "140px" }}
                >
                  {sauce.name}
                </IngredientButton>
              ))}
            </ButtonRow>
          </>
        );
      case "topbun":
        return (
          <>
            <StageTitle>Top Bun</StageTitle>
            <ShowName>Ready to close your sandwich?</ShowName>
            <ButtonRow>
              <NavButton onClick={handleNext}>Add Top Bun & Finish</NavButton>
            </ButtonRow>
          </>
        );
      case "finish":
        return (
          <>
            <PacManChef>
              <img src={PACMAN_CHEF} alt="Pac-Man Chef" style={{ width: 64, height: 64 }} />
            </PacManChef>
            <StageTitle>Thank you for choosing Pac-Mac!</StageTitle>
            <ShowName>
              <pre style={{
                textAlign: "left",
                background: "#fffbe8",
                padding: "12px",
                borderRadius: "8px"
              }}>{burgerSummary}</pre>
            </ShowName>
            <WhatsAppButton href={whatsappUrl} target="_blank" rel="noopener noreferrer">
              Send Order via WhatsApp
            </WhatsAppButton>
            <NavButton onClick={handleRestart} style={{ marginTop: "14px" }}>
              Make Another Sandwich
            </NavButton>
          </>
        );
      default:
        return null;
    }
  };

  // Burger display, builds visually
  const displayLayers = burgerLayers.filter(Boolean).map((img, idx) =>
    img ? <LayerImg key={idx} src={img} alt={`Layer ${idx}`} /> : null
  );

  return (
    <Container>
      <Title>🍔 Sandwich Builder Game</Title>
      <BurgerStack>{displayLayers}</BurgerStack>
      {renderStage()}
      {stage < STAGES.length - 1 && stage !== STAGES.indexOf("topbun") && (
        <ButtonRow>
          <NavButton onClick={handleBack} disabled={stage === 0}>
            Back
          </NavButton>
          <NavButton onClick={handleNext}>Next</NavButton>
        </ButtonRow>
      )}
    </Container>
  );
}

export default App;
