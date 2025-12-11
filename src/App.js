import React, { useState } from "react";
import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from "chart.js";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

function App() {
  // DAIRY AND DAIRY-RELATED SOLVENTS
  const solvents = {
    "whole-milk": {
      name: "Whole Milk",
      baseFP: -0.55,
      Kf: 1.86,
      color: "#E3F2FD",
      density: 1.032,
    },
    "heavy-cream": {
      name: "Heavy Cream",
      baseFP: -0.68,
      Kf: 1.85,
      color: "#FFF5EE",
      density: 0.994,
    },
    "half-half": {
      name: "Half & Half",
      baseFP: -0.6,
      Kf: 1.86,
      color: "#FAF0E6",
      density: 1.018,
    },
    "yogurt-base": {
      name: "Yogurt Base",
      baseFP: -0.62,
      Kf: 1.87,
      color: "#F5FFFA",
      density: 1.045,
    },
    "condensed-milk": {
      name: "Condensed Milk",
      baseFP: -4.5,
      Kf: 1.82,
      color: "#FFFAF0",
      density: 1.35,
    },
    buttermilk: {
      name: "Buttermilk",
      baseFP: -0.58,
      Kf: 1.86,
      color: "#F8F8FF",
      density: 1.035,
    },
    "coconut-milk": {
      name: "Coconut Milk",
      baseFP: -0.5,
      Kf: 1.86,
      color: "#FFF3E0",
      density: 0.96,
    },
    "almond-milk": {
      name: "Almond Milk",
      baseFP: -0.45,
      Kf: 1.86,
      color: "#FFFDE7",
      density: 1.01,
    },
  };

  // SOLUTES FOR DAIRY FREEZING
  const solutes = {
    sucrose: {
      name: "Sucrose (Sugar)",
      molarMass: 342.3,
      iFactor: 1,
      color: "#FFE4E1",
    },
    lactose: {
      name: "Lactose",
      molarMass: 342.3,
      iFactor: 1,
      color: "#F5F5DC",
    },
    glucose: {
      name: "Glucose",
      molarMass: 180.16,
      iFactor: 1,
      color: "#F0FFF0",
    },
    fructose: {
      name: "Fructose",
      molarMass: 180.16,
      iFactor: 1,
      color: "#FFF0F5",
    },
    "corn-syrup": {
      name: "Corn Syrup",
      molarMass: 180.16,
      iFactor: 1,
      color: "#FFF8DC",
    },
    honey: {
      name: "Honey",
      molarMass: 180.16,
      iFactor: 1,
      color: "#FFFACD",
    },
    maltose: {
      name: "Maltose",
      molarMass: 342.3,
      iFactor: 1,
      color: "#FAF0E6",
    },
    salt: {
      name: "Salt (NaCl)",
      molarMass: 58.44,
      iFactor: 2,
      color: "#F0FFFF",
    },
  };

  // State management
  const [solventType, setSolventType] = useState("whole-milk");
  const [soluteType, setSoluteType] = useState("sucrose");
  const [solventMass, setSolventMass] = useState(1000);
  const [soluteMass, setSoluteMass] = useState(150);
  const [showSolventDropdown, setShowSolventDropdown] = useState(false);
  const [showSoluteDropdown, setShowSoluteDropdown] = useState(false);

  // Get current selections
  const currentSolvent = solvents[solventType];
  const currentSolute = solutes[soluteType];

  // Calculate function
  const calculate = () => {
    const moles = soluteMass / currentSolute.molarMass;
    const solventKg = solventMass / 1000;
    const molality = moles / solventKg;
    const deltaTf = currentSolute.iFactor * currentSolvent.Kf * molality;
    const newFP = currentSolvent.baseFP - deltaTf;

    const depressionPercent = (deltaTf / Math.abs(currentSolvent.baseFP)) * 100;
    const textureScore = Math.min(100, 20 + deltaTf * 15);

    return {
      deltaTf: deltaTf.toFixed(2),
      newFP: newFP.toFixed(2),
      molality: molality.toFixed(4),
      depressionPercent: depressionPercent.toFixed(1),
      textureScore: Math.round(textureScore),
    };
  };

  const results = calculate();

  // Chart data
  const chartData = {
    labels: ["Liquid", "Cooling", "Freezing", "Hardening", "Frozen"],
    datasets: [
      {
        label: `${currentSolvent.name} Alone`,
        data: [10, 5, currentSolvent.baseFP, currentSolvent.baseFP - 1, -18],
        borderColor: "#4A90E2",
        backgroundColor: "rgba(74, 144, 226, 0.1)",
        borderWidth: 3,
        fill: true,
      },
      {
        label: `With ${currentSolute.name}`,
        data: [
          10,
          5,
          parseFloat(results.newFP),
          parseFloat(results.newFP) - 1,
          -18,
        ],
        borderColor: "#D0021B",
        backgroundColor: "rgba(208, 2, 27, 0.1)",
        borderWidth: 3,
        fill: true,
        borderDash: [5, 3],
      },
    ],
  };

  return (
    <div style={styles.container}>
      {/* HEADER */}
      <div style={styles.header}>
        <h1>🧊 Freezing Point Depression Calculator</h1>
        <p>Dairy Technology Application - Group 3</p>
      </div>

      <div style={styles.content}>
        {/* LEFT PANEL - CONTROLS */}
        <div style={styles.leftPanel}>
          {/* SOLVENT SELECTION */}
          <div style={styles.controlCard}>
            <h2>🥛 Select Solvent</h2>
            <div style={styles.dropdownContainer}>
              <button
                onClick={() => {
                  setShowSolventDropdown(!showSolventDropdown);
                  setShowSoluteDropdown(false);
                }}
                style={styles.dropdownButton}
              >
                <span>{currentSolvent.name}</span>
                <span>{showSolventDropdown ? "▲" : "▼"}</span>
              </button>

              {showSolventDropdown && (
                <div style={styles.dropdownMenu}>
                  {Object.entries(solvents).map(([key, solvent]) => (
                    <button
                      key={key}
                      onClick={() => {
                        setSolventType(key);
                        setShowSolventDropdown(false);
                      }}
                      style={{
                        ...styles.dropdownItem,
                        backgroundColor:
                          solventType === key ? solvent.color : "white",
                      }}
                    >
                      {solvent.name}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div style={styles.solventInfo}>
              <p>
                <strong>Base Freezing Point:</strong> {currentSolvent.baseFP}°C
              </p>
              <p>
                <strong>Kf Value:</strong> {currentSolvent.Kf}
              </p>
            </div>
          </div>

          {/* SOLUTE SELECTION */}
          <div style={styles.controlCard}>
            <h2>🍬 Select Solute</h2>
            <div style={styles.dropdownContainer}>
              <button
                onClick={() => {
                  setShowSoluteDropdown(!showSoluteDropdown);
                  setShowSolventDropdown(false);
                }}
                style={styles.dropdownButton}
              >
                <span>{currentSolute.name}</span>
                <span>{showSoluteDropdown ? "▲" : "▼"}</span>
              </button>

              {showSoluteDropdown && (
                <div style={styles.dropdownMenu}>
                  {Object.entries(solutes).map(([key, solute]) => (
                    <button
                      key={key}
                      onClick={() => {
                        setSoluteType(key);
                        setShowSoluteDropdown(false);
                      }}
                      style={{
                        ...styles.dropdownItem,
                        backgroundColor:
                          soluteType === key ? solute.color : "white",
                      }}
                    >
                      {solute.name}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div style={styles.soluteInfo}>
              <p>
                <strong>Molar Mass:</strong> {currentSolute.molarMass} g/mol
              </p>
              <p>
                <strong>i-factor:</strong> {currentSolute.iFactor}
              </p>
            </div>
          </div>

          {/* QUANTITY CONTROLS */}
          <div style={styles.controlCard}>
            <h2>⚖️ Adjust Quantities</h2>

            <div style={styles.sliderGroup}>
              <label>
                <strong>{currentSolvent.name}:</strong> {solventMass}g
              </label>
              <input
                type="range"
                min="100"
                max="5000"
                value={solventMass}
                onChange={(e) => setSolventMass(Number(e.target.value))}
                style={styles.slider}
              />
            </div>

            <div style={styles.sliderGroup}>
              <label>
                <strong>{currentSolute.name}:</strong> {soluteMass}g
              </label>
              <input
                type="range"
                min="0"
                max="500"
                value={soluteMass}
                onChange={(e) => setSoluteMass(Number(e.target.value))}
                style={styles.slider}
              />
            </div>
          </div>
        </div>

        {/* RIGHT PANEL - RESULTS */}
        <div style={styles.rightPanel}>
          {/* RESULTS */}
          <div style={styles.resultsCard}>
            <h2>📊 Results</h2>
            <div style={styles.resultsGrid}>
              <div style={styles.resultBox}>
                <h3>ΔT_f</h3>
                <div style={styles.resultValue}>{results.deltaTf} °C</div>
                <p>Freezing point depression</p>
              </div>

              <div style={styles.resultBox}>
                <h3>New Freezing Point</h3>
                <div style={styles.resultValue}>{results.newFP} °C</div>
                <p>From: {currentSolvent.baseFP}°C</p>
              </div>

              <div style={styles.resultBox}>
                <h3>Molality</h3>
                <div style={styles.resultValue}>{results.molality} m</div>
                <p>Concentration</p>
              </div>

              <div style={styles.resultBox}>
                <h3>Texture Score</h3>
                <div style={styles.resultValue}>{results.textureScore}/100</div>
                <p>Ice crystal quality</p>
              </div>
            </div>
          </div>

          {/* CHART */}
          <div style={styles.chartCard}>
            <h2>📈 Freezing Curve</h2>
            <div style={styles.chartContainer}>
              <Line
                data={chartData}
                options={{
                  responsive: true,
                  maintainAspectRatio: false,
                }}
              />
            </div>
          </div>

          {/* FORMULA */}
          <div style={styles.formulaCard}>
            <h2>📝 Formula</h2>
            <div style={styles.formulaBox}>
              <h3>ΔT_f = i × K_f × m</h3>
              <p>
                <strong>Where:</strong>
              </p>
              <ul style={styles.formulaList}>
                <li>ΔT_f = {results.deltaTf}°C (Freezing point depression)</li>
                <li>i = {currentSolute.iFactor} (Van't Hoff factor)</li>
                <li>
                  K_f = {currentSolvent.Kf} °C·kg/mol (Cryoscopic constant)
                </li>
                <li>m = {results.molality} mol/kg (Molality)</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* FOOTER */}
      <div style={styles.footer}>
        <p>
          ✅ 3 Inputs: Solvent, Solute, Mass | ✅ 3 Outputs: ΔT_f, New FP,
          Molality | ✅ Visual: Freezing curve
        </p>
        <p>
          Group 3 - Freezing Point Depression | FSD46803 Dairy Products
          Technology
        </p>
      </div>
    </div>
  );
}

// STYLES - COMPLETE AND ERROR-FREE
const styles = {
  container: {
    fontFamily: "Arial, sans-serif",
    backgroundColor: "#f5f7fa",
    minHeight: "100vh",
    padding: "20px",
  },
  header: {
    backgroundColor: "#1e40af",
    color: "white",
    padding: "20px",
    borderRadius: "10px",
    textAlign: "center",
    marginBottom: "20px",
  },
  content: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "20px",
    maxWidth: "1200px",
    margin: "0 auto",
  },
  leftPanel: {
    display: "flex",
    flexDirection: "column",
    gap: "20px",
  },
  rightPanel: {
    display: "flex",
    flexDirection: "column",
    gap: "20px",
  },
  controlCard: {
    backgroundColor: "white",
    padding: "20px",
    borderRadius: "10px",
    boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
  },
  dropdownContainer: {
    position: "relative",
    marginBottom: "15px",
  },
  dropdownButton: {
    width: "100%",
    padding: "12px",
    backgroundColor: "#f8fafc",
    border: "2px solid #cbd5e1",
    borderRadius: "8px",
    fontSize: "16px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    cursor: "pointer",
  },
  dropdownMenu: {
    position: "absolute",
    top: "100%",
    left: 0,
    right: 0,
    backgroundColor: "white",
    border: "1px solid #cbd5e1",
    borderRadius: "8px",
    boxShadow: "0 4px 6px rgba(0,0,0,0.1)",
    zIndex: 100,
    maxHeight: "300px",
    overflowY: "auto",
  },
  dropdownItem: {
    width: "100%",
    padding: "10px",
    border: "none",
    backgroundColor: "white",
    textAlign: "left",
    cursor: "pointer",
    borderBottom: "1px solid #f1f5f9",
  },
  solventInfo: {
    backgroundColor: "#f8fafc",
    padding: "10px",
    borderRadius: "8px",
    fontSize: "14px",
  },
  soluteInfo: {
    backgroundColor: "#f8fafc",
    padding: "10px",
    borderRadius: "8px",
    fontSize: "14px",
  },
  sliderGroup: {
    marginBottom: "20px",
  },
  slider: {
    width: "100%",
    marginTop: "10px",
  },
  resultsCard: {
    backgroundColor: "white",
    padding: "20px",
    borderRadius: "10px",
    boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
  },
  resultsGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(2, 1fr)",
    gap: "15px",
    marginTop: "15px",
  },
  resultBox: {
    backgroundColor: "#f0f7ff",
    padding: "15px",
    borderRadius: "8px",
    textAlign: "center",
  },
  resultValue: {
    fontSize: "24px",
    fontWeight: "bold",
    color: "#1e40af",
    margin: "10px 0",
  },
  chartCard: {
    backgroundColor: "white",
    padding: "20px",
    borderRadius: "10px",
    boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
  },
  chartContainer: {
    height: "250px",
    marginTop: "15px",
  },
  formulaCard: {
    backgroundColor: "#fff8e1",
    padding: "20px",
    borderRadius: "10px",
    boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
    border: "2px solid #ffeaa7",
  },
  formulaBox: {
    backgroundColor: "white",
    padding: "15px",
    borderRadius: "8px",
    marginTop: "10px",
  },
  formulaList: {
    margin: "10px 0",
    paddingLeft: "20px",
  },
  footer: {
    backgroundColor: "#2c3e50",
    color: "white",
    padding: "20px",
    borderRadius: "10px",
    marginTop: "30px",
    textAlign: "center",
    fontSize: "14px",
  },
};

export default App;
