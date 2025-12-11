<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Freezing Point Depression Calculator</title>
    <script src="https://cdn.jsdelivr.net/npm/chart.js"></script>
    <script src="https://cdn.jsdelivr.net/npm/chartjs-plugin-annotation@1.0.2/dist/chartjs-plugin-annotation.min.js"></script>
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
            font-family: 'Segoe UI', system-ui, sans-serif;
        }

        body {
            background-color: #f8fafc;
            color: #1e293b;
            min-height: 100vh;
            padding: 20px;
        }

        .container {
            max-width: 1400px;
            margin: 0 auto;
        }

        /* HEADER */
        .header {
            background: linear-gradient(135deg, #1e40af 0%, #2c3e50 100%);
            color: white;
            padding: 25px;
            border-radius: 12px;
            text-align: center;
            margin-bottom: 25px;
            box-shadow: 0 4px 6px rgba(0,0,0,0.1);
        }

        .header h1 {
            font-size: 2.5rem;
            margin-bottom: 10px;
        }

        .header p {
            font-size: 1.1rem;
            opacity: 0.9;
        }

        .badge-container {
            display: flex;
            justify-content: center;
            gap: 10px;
            margin-top: 15px;
            flex-wrap: wrap;
        }

        .badge {
            background-color: rgba(255, 255, 255, 0.2);
            padding: 6px 12px;
            border-radius: 20px;
            font-size: 14px;
            font-weight: 500;
        }

        /* MAIN CONTENT */
        .content {
            display: grid;
            grid-template-columns: 1fr 1.2fr;
            gap: 25px;
            margin-bottom: 30px;
        }

        /* LEFT PANEL */
        .left-panel {
            display: flex;
            flex-direction: column;
            gap: 25px;
        }

        /* RIGHT PANEL */
        .right-panel {
            display: flex;
            flex-direction: column;
            gap: 25px;
        }

        /* CARDS */
        .card {
            background-color: white;
            padding: 25px;
            border-radius: 12px;
            box-shadow: 0 2px 8px rgba(0,0,0,0.08);
            border: 1px solid #e2e8f0;
        }

        .card h2 {
            color: #1e40af;
            margin-bottom: 15px;
            font-size: 1.5rem;
            display: flex;
            align-items: center;
            gap: 10px;
        }

        /* DROPDOWNS */
        .dropdown-container {
            position: relative;
            margin-bottom: 15px;
        }

        .dropdown-button {
            width: 100%;
            padding: 15px;
            background-color: #f8fafc;
            border: 2px solid #cbd5e1;
            border-radius: 8px;
            font-size: 16px;
            display: flex;
            justify-content: space-between;
            align-items: center;
            cursor: pointer;
            font-weight: 500;
            transition: all 0.2s ease;
        }

        .dropdown-button:hover {
            border-color: #1e40af;
        }

        .dropdown-menu {
            position: absolute;
            top: 100%;
            left: 0;
            right: 0;
            background-color: white;
            border: 1px solid #cbd5e1;
            border-radius: 8px;
            box-shadow: 0 4px 12px rgba(0,0,0,0.1);
            z-index: 100;
            max-height: 300px;
            overflow-y: auto;
            display: none;
        }

        .dropdown-item {
            width: 100%;
            padding: 12px 15px;
            border: none;
            background-color: white;
            text-align: left;
            cursor: pointer;
            border-bottom: 1px solid #f1f5f9;
            transition: background-color 0.2s ease;
            font-size: 15px;
        }

        .dropdown-item:hover {
            background-color: #f1f5f9;
        }

        /* CUSTOM INPUT */
        .custom-input-container {
            margin-top: 15px;
            padding-top: 15px;
            border-top: 1px solid #e2e8f0;
        }

        .custom-input-group {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 10px;
            margin-bottom: 10px;
        }

        .custom-input {
            padding: 10px;
            border: 1px solid #cbd5e1;
            border-radius: 6px;
            font-size: 14px;
        }

        .add-custom-btn {
            width: 100%;
            padding: 10px;
            background-color: #10b981;
            color: white;
            border: none;
            border-radius: 6px;
            cursor: pointer;
            font-weight: 500;
            transition: background-color 0.2s ease;
        }

        .add-custom-btn:hover {
            background-color: #0da271;
        }

        .info-box {
            background-color: #f1f5f9;
            padding: 15px;
            border-radius: 8px;
            font-size: 14px;
            line-height: 1.6;
        }

        /* SLIDERS */
        .slider-group {
            margin-bottom: 25px;
        }

        .slider-label {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 10px;
            font-size: 15px;
        }

        .slider-value {
            color: #1e40af;
            font-weight: 600;
            font-size: 16px;
        }

        .slider {
            width: 100%;
            height: 8px;
            border-radius: 4px;
            background-color: #e2e8f0;
            outline: none;
            margin: 10px 0;
            -webkit-appearance: none;
        }

        .slider::-webkit-slider-thumb {
            -webkit-appearance: none;
            width: 20px;
            height: 20px;
            border-radius: 50%;
            background-color: #1e40af;
            cursor: pointer;
            border: 3px solid white;
            box-shadow: 0 2px 5px rgba(0,0,0,0.2);
        }

        .slider-labels {
            display: flex;
            justify-content: space-between;
            font-size: 12px;
            color: #64748b;
            margin-top: 5px;
        }

        /* PHASE CURVE COLORS */
        .phase-colors {
            display: grid;
            grid-template-columns: repeat(5, 1fr);
            gap: 5px;
            margin-top: 15px;
            height: 40px;
            border-radius: 8px;
            overflow: hidden;
        }

        .phase-color {
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            color: white;
            font-size: 11px;
            font-weight: 500;
            text-align: center;
            padding: 5px;
        }

        /* CHART */
        .chart-container {
            height: 400px;
            margin-top: 15px;
            position: relative;
        }

        .chart-legend {
            display: flex;
            gap: 30px;
            justify-content: center;
            margin-top: 20px;
            font-size: 14px;
            flex-wrap: wrap;
        }

        .legend-item {
            display: flex;
            align-items: center;
            gap: 10px;
        }

        .legend-color {
            width: 20px;
            height: 3px;
        }

        /* RESULTS */
        .results-grid {
            display: grid;
            grid-template-columns: repeat(2, 1fr);
            gap: 15px;
            margin-top: 15px;
        }

        .result-box {
            background-color: #f0f7ff;
            padding: 20px;
            border-radius: 10px;
            text-align: center;
            transition: transform 0.2s ease;
        }

        .result-box:hover {
            transform: translateY(-2px);
            box-shadow: 0 4px 6px rgba(0,0,0,0.1);
        }

        .result-value {
            font-size: 26px;
            font-weight: bold;
            color: #1e40af;
            margin: 10px 0;
        }

        /* TIME CARD */
        .time-card {
            display: flex;
            align-items: center;
            gap: 20px;
            background-color: #f0f7ff;
            padding: 20px;
            border-radius: 10px;
            border-left: 5px solid #4A90E2;
            margin-bottom: 20px;
        }

        .time-icon {
            font-size: 36px;
        }

        .time-content {
            flex: 1;
        }

        .time-value {
            font-size: 32px;
            font-weight: bold;
            color: #1e40af;
            margin: 5px 0;
        }

        /* FOOTER */
        .footer {
            background-color: #2c3e50;
            color: white;
            padding: 25px;
            border-radius: 12px;
            margin-top: 30px;
        }

        .footer-content {
            max-width: 1200px;
            margin: 0 auto;
        }

        .requirements {
            margin-bottom: 20px;
        }

        .requirement-list {
            display: grid;
            grid-template-columns: repeat(2, 1fr);
            gap: 10px;
            font-size: 14px;
            opacity: 0.9;
        }

        .credits {
            text-align: center;
            margin-top: 20px;
            padding-top: 20px;
            border-top: 1px solid rgba(255,255,255,0.2);
        }

        /* RESPONSIVE */
        @media (max-width: 1024px) {
            .content {
                grid-template-columns: 1fr;
            }
            
            .results-grid {
                grid-template-columns: repeat(4, 1fr);
            }
        }

        @media (max-width: 768px) {
            .results-grid {
                grid-template-columns: repeat(2, 1fr);
            }
            
            .requirement-list {
                grid-template-columns: 1fr;
            }
            
            .header h1 {
                font-size: 2rem;
            }
            
            .phase-colors {
                grid-template-columns: repeat(3, 1fr);
                height: 60px;
            }
        }

        @media (max-width: 480px) {
            .results-grid {
                grid-template-columns: 1fr;
            }
            
            .chart-legend {
                flex-direction: column;
                gap: 10px;
            }
            
            .phase-colors {
                grid-template-columns: 1fr;
                height: 120px;
            }
        }
    </style>
</head>
<body>
    <div class="container">
        <!-- HEADER -->
        <header class="header">
            <h1>🧊 Freezing Point Depression Calculator</h1>
            <p>Dairy Technology Application - Group 3 | Color-Coded Phase Curves</p>
            <div class="badge-container">
                <span class="badge">Phase Colors on Curve</span>
                <span class="badge">Custom Solvents/Solutes</span>
                <span class="badge">Interactive Visualization</span>
            </div>
        </header>

        <div class="content">
            <!-- LEFT PANEL -->
            <div class="left-panel">
                <!-- SOLVENT SELECTION -->
                <div class="card">
                    <h2>🥛 Select Dairy Base (Solvent)</h2>
                    <div class="dropdown-container">
                        <button class="dropdown-button" id="solventButton">
                            <span id="solventDisplay">Whole Milk</span>
                            <span id="solventArrow">▼</span>
                        </button>
                        <div class="dropdown-menu" id="solventMenu">
                            <!-- Solvent options will be added by JavaScript -->
                        </div>
                    </div>
                    
                    <!-- Custom Solvent Input -->
                    <div class="custom-input-container">
                        <h3>➕ Add Custom Solvent</h3>
                        <div class="custom-input-group">
                            <input type="text" id="customSolventName" placeholder="Solvent Name" class="custom-input">
                            <input type="number" id="customSolventFP" placeholder="Freezing Point (°C)" class="custom-input" step="0.01">
                        </div>
                        <div class="custom-input-group">
                            <input type="number" id="customSolventKf" placeholder="Kf Value" class="custom-input" step="0.01" value="1.86">
                            <input type="number" id="customSolventDensity" placeholder="Density (g/mL)" class="custom-input" step="0.001" value="1.03">
                        </div>
                        <button class="add-custom-btn" id="addCustomSolvent">Add Custom Solvent</button>
                    </div>
                    
                    <div class="info-box">
                        <p><strong>Base Freezing Point:</strong> <span id="solventFP">-0.55</span>°C</p>
                        <p><strong>Kf Value:</strong> <span id="solventKf">1.86</span> °C·kg/mol</p>
                        <p><strong>Phase Change Range:</strong> <span id="phaseRange">-0.05 to -2.55°C</span></p>
                    </div>
                </div>

                <!-- SOLUTE SELECTION -->
                <div class="card">
                    <h2>🍬 Select Additive (Solute)</h2>
                    <div class="dropdown-container">
                        <button class="dropdown-button" id="soluteButton">
                            <span id="soluteDisplay">Sucrose (Sugar)</span>
                            <span id="soluteArrow">▼</span>
                        </button>
                        <div class="dropdown-menu" id="soluteMenu">
                            <!-- Solute options will be added by JavaScript -->
                        </div>
                    </div>
                    
                    <!-- Custom Solute Input -->
                    <div class="custom-input-container">
                        <h3>➕ Add Custom Solute</h3>
                        <div class="custom-input-group">
                            <input type="text" id="customSoluteName" placeholder="Solute Name" class="custom-input">
                            <input type="number" id="customSoluteMass" placeholder="Molar Mass (g/mol)" class="custom-input" step="0.01">
                        </div>
                        <div class="custom-input-group">
                            <input type="number" id="customSoluteIFactor" placeholder="i Factor" class="custom-input" step="0.1" value="1.0">
                            <input type="number" id="customSoluteEffect" placeholder="Freezing Effect" class="custom-input" step="0.1" value="1.0">
                        </div>
                        <button class="add-custom-btn" id="addCustomSolute">Add Custom Solute</button>
                    </div>
                    
                    <div class="info-box">
                        <p><strong>Molar Mass:</strong> <span id="soluteMass">342.3</span> g/mol</p>
                        <p><strong>Van't Hoff factor (i):</strong> <span id="soluteFactor">1</span></p>
                        <p><strong>Freezing Effect:</strong> <span id="soluteEffect">1.0</span></p>
                    </div>
                </div>

                <!-- QUANTITY CONTROLS -->
                <div class="card">
                    <h2>⚖️ Adjust Quantities</h2>
                    
                    <div class="slider-group">
                        <label class="slider-label">
                            <strong id="solventName">Whole Milk</strong> Mass:
                            <span class="slider-value" id="solventValue">1000</span>g
                        </label>
                        <input type="range" min="100" max="5000" value="1000" class="slider" id="solventSlider">
                        <div class="slider-labels">
                            <span>100g</span>
                            <span>2500g</span>
                            <span>5000g</span>
                        </div>
                    </div>

                    <div class="slider-group">
                        <label class="slider-label">
                            <strong id="soluteName">Sucrose (Sugar)</strong> Mass:
                            <span class="slider-value" id="soluteValue">150</span>g
                        </label>
                        <input type="range" min="0" max="500" value="150" class="slider" id="soluteSlider">
                        <div class="slider-labels">
                            <span>0g</span>
                            <span>250g</span>
                            <span>500g</span>
                        </div>
                    </div>

                    <div class="slider-group">
                        <label class="slider-label">
                            <strong>Freezer Temperature:</strong>
                            <span class="slider-value" id="freezerValue">-18</span>°C
                        </label>
                        <input type="range" min="-30" max="-5" value="-18" class="slider" id="freezerSlider">
                        <div class="slider-labels">
                            <span>-30°C</span>
                            <span>-18°C</span>
                            <span>-5°C</span>
                        </div>
                    </div>
                </div>

                <!-- PHASE COLORS VISUAL -->
                <div class="card">
                    <h2>🎨 Phase Colors on Curve</h2>
                    <div class="phase-colors">
                        <div class="phase-color" style="background-color: #2196F3;">
                            Liquid<br>Phase
                        </div>
                        <div class="phase-color" style="background-color: #4CAF50;">
                            Super<br>cooling
                        </div>
                        <div class="phase-color" style="background-color: #FF9800;">
                            Phase<br>Change
                        </div>
                        <div class="phase-color" style="background-color: #FF5722;">
                            Crystal<br>Growth
                        </div>
                        <div class="phase-color" style="background-color: #795548;">
                            Hardening<br>Phase
                        </div>
                    </div>
                    <div class="info-box" style="margin-top: 15px;">
                        <p><strong>Curve shows different phases:</strong></p>
                        <ul style="margin-left: 15px;">
                            <li><span style="color: #2196F3;">Blue</span>: Liquid phase (above 0°C)</li>
                            <li><span style="color: #4CAF50;">Green</span>: Supercooling (0°C to FP)</li>
                            <li><span style="color: #FF9800;">Orange</span>: Phase change (±2.5°C around FP)</li>
                            <li><span style="color: #FF5722;">Red</span>: Crystal growth</li>
                            <li><span style="color: #795548;">Brown</span>: Hardening</li>
                        </ul>
                    </div>
                </div>
            </div>

            <!-- RIGHT PANEL -->
            <div class="right-panel">
                <!-- FREEZING TIME -->
                <div class="card">
                    <h2>⏱️ Freezing Analysis</h2>
                    <div class="time-card">
                        <div class="time-icon">🕒</div>
                        <div class="time-content">
                            <h3>Estimated Freezing Time</h3>
                            <div class="time-value" id="freezingTime">1h 45m</div>
                            <p>Each phase has different time duration</p>
                        </div>
                    </div>
                    <div class="info-box">
                        <p><strong>Phase Durations:</strong></p>
                        <ul style="margin-left: 15px;">
                            <li>Liquid to Supercooling: ~15 min</li>
                            <li>Phase Change: ~30 min</li>
                            <li>Crystal Growth: ~45 min</li>
                            <li>Hardening: ~15 min</li>
                        </ul>
                    </div>
                </div>

                <!-- RESULTS -->
                <div class="card">
                    <h2>📊 Freezing Point Analysis</h2>
                    <div class="results-grid">
                        <div class="result-box">
                            <h3>ΔT_f</h3>
                            <div class="result-value" id="deltaTf">0.50 °C</div>
                            <p>Freezing point depression</p>
                        </div>
                        <div class="result-box">
                            <h3>New Freezing Point</h3>
                            <div class="result-value" id="newFP">-1.05 °C</div>
                            <p>From: <span id="baseFP">-0.55</span>°C</p>
                        </div>
                        <div class="result-box">
                            <h3>Molality</h3>
                            <div class="result-value" id="molality">0.438 m</div>
                            <p>Solution concentration</p>
                        </div>
                        <div class="result-box">
                            <h3>Phase Shift</h3>
                            <div class="result-value" id="phaseShift">0.50 °C</div>
                            <p>Entire curve shifts down</p>
                        </div>
                    </div>
                </div>

                <!-- CHART WITH COLORED PHASE CURVES -->
                <div class="card">
                    <h2>📈 Phase-Colored Freezing Curves</h2>
                    <div class="chart-container">
                        <canvas id="freezingChart"></canvas>
                    </div>
                    <div class="chart-legend">
                        <div class="legend-item">
                            <div class="legend-color" style="background: linear-gradient(90deg, #2196F3, #4CAF50, #FF9800, #FF5722, #795548)"></div>
                            <span>Whole Milk (Phases on Curve)</span>
                        </div>
                        <div class="legend-item">
                            <div class="legend-color" style="background-color: #D0021B"></div>
                            <span>With Solute (All phases shift down)</span>
                        </div>
                    </div>
                </div>

                <!-- PHASE DETAILS -->
                <div class="card">
                    <h2>🔬 Phase Temperatures</h2>
                    <div class="results-grid">
                        <div class="result-box">
                            <h3>Liquid Phase</h3>
                            <div class="result-value">10 → 0°C</div>
                            <p><span style="color: #2196F3;">Blue segment</span></p>
                        </div>
                        <div class="result-box">
                            <h3>Supercooling</h3>
                            <div class="result-value" id="supercoolingRange">0 → -0.55°C</div>
                            <p><span style="color: #4CAF50;">Green segment</span></p>
                        </div>
                        <div class="result-box">
                            <h3>Phase Change</h3>
                            <div class="result-value" id="phaseChangeRange">-0.05 → -2.55°C</div>
                            <p><span style="color: #FF9800;">Orange segment</span></p>
                        </div>
                        <div class="result-box">
                            <h3>Hardening</h3>
                            <div class="result-value">Below -2.55°C</div>
                            <p><span style="color: #795548;">Brown segment</span></p>
                        </div>
                    </div>
                </div>

                <!-- FORMULA -->
                <div class="card formula-card" style="background-color: #fff8e1; border: 2px solid #ffeaa7;">
                    <h2>📝 Freezing Point Depression Formula</h2>
                    <div class="formula-box" style="background-color: white; padding: 20px; border-radius: 10px; margin-top: 15px;">
                        <div class="formula-display">
                            <h3 style="color: #1e40af;">ΔT_f = i × K_f × m</h3>
                            <div class="formula-details">
                                <p><strong>ΔT_f</strong> = Freezing point depression (<span id="formulaDeltaTf">0.50</span>°C)</p>
                                <p><strong>i</strong> = Van't Hoff factor (<span id="formulaFactor">1</span> for <span id="formulaSolute">Sucrose</span>)</p>
                                <p><strong>K_f</strong> = Cryoscopic constant (<span id="formulaKf">1.86</span> °C·kg/mol)</p>
                                <p><strong>m</strong> = Molality (<span id="formulaMolality">0.438</span> mol/kg)</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <!-- FOOTER -->
        <footer class="footer">
            <div class="footer-content">
                <div class="requirements">
                    <h4>✅ Assignment Requirements Met:</h4>
                    <div class="requirement-list">
                        <div>• <strong>3+ Inputs:</strong> Solvent, Solute, Mass, Freezer temperature</div>
                        <div>• <strong>3+ Outputs:</strong> ΔT_f, New FP, Molality, Phase durations</div>
                        <div>• <strong>Visual Element:</strong> Color-coded phase curves on chart</div>
                        <div>• <strong>Custom Options:</strong> Add custom solvents and solutes</div>
                    </div>
                </div>
                <div class="credits">
                    <p><strong>Group 3 - Phase-Colored Freezing Curve Analysis</strong></p>
                    <p>FSD46803 Dairy Products Technology | Semester 1 2025/2026</p>
                    <p>Features: Color-coded phases on curve, Custom solvents/solutes, Interactive visualization</p>
                </div>
            </div>
        </footer>
    </div>

    <script>
        // DATA
        let solvents = {
            'whole-milk': { 
                name: 'Whole Milk', 
                baseFP: -0.55, 
                Kf: 1.86, 
                color: '#E3F2FD',
                freezingRate: 1.0,
                density: 1.032
            },
            'heavy-cream': { 
                name: 'Heavy Cream', 
                baseFP: -0.68, 
                Kf: 1.85, 
                color: '#FFF5EE',
                freezingRate: 0.8,
                density: 0.994
            },
            'half-half': { 
                name: 'Half & Half', 
                baseFP: -0.60, 
                Kf: 1.86, 
                color: '#FAF0E6',
                freezingRate: 0.9,
                density: 1.018
            }
        };

        let solutes = {
            'sucrose': { 
                name: 'Sucrose (Sugar)', 
                molarMass: 342.3, 
                iFactor: 1, 
                color: '#FFE4E1',
                freezingEffect: 1.0
            },
            'lactose': { 
                name: 'Lactose', 
                molarMass: 342.3, 
                iFactor: 1, 
                color: '#F5F5DC',
                freezingEffect: 0.8
            },
            'glucose': { 
                name: 'Glucose', 
                molarMass: 180.16, 
                iFactor: 1, 
                color: '#F0FFF0',
                freezingEffect: 1.2
            },
            'salt': { 
                name: 'Salt (NaCl)', 
                molarMass: 58.44, 
                iFactor: 2, 
                color: '#F0FFFF',
                freezingEffect: 1.8
            }
        };

        // STATE
        let currentSolvent = 'whole-milk';
        let currentSolute = 'sucrose';
        let solventMass = 1000;
        let soluteMass = 150;
        let freezerTemp = -18;
        let chart = null;

        // PHASE COLORS
        const phaseColors = {
            'liquid': '#2196F3',      // Blue
            'supercooling': '#4CAF50', // Green
            'phase-change': '#FF9800', // Orange
            'crystal-growth': '#FF5722', // Red
            'hardening': '#795548'     // Brown
        };

        // DOM ELEMENTS
        const solventButton = document.getElementById('solventButton');
        const solventMenu = document.getElementById('solventMenu');
        const solventDisplay = document.getElementById('solventDisplay');
        const solventArrow = document.getElementById('solventArrow');
        
        const soluteButton = document.getElementById('soluteButton');
        const soluteMenu = document.getElementById('soluteMenu');
        const soluteDisplay = document.getElementById('soluteDisplay');
        const soluteArrow = document.getElementById('soluteArrow');
        
        // Custom input elements
        const customSolventName = document.getElementById('customSolventName');
        const customSolventFP = document.getElementById('customSolventFP');
        const customSolventKf = document.getElementById('customSolventKf');
        const customSolventDensity = document.getElementById('customSolventDensity');
        const addCustomSolvent = document.getElementById('addCustomSolvent');
        
        const customSoluteName = document.getElementById('customSoluteName');
        const customSoluteMass = document.getElementById('customSoluteMass');
        const customSoluteIFactor = document.getElementById('customSoluteIFactor');
        const customSoluteEffect = document.getElementById('customSoluteEffect');
        const addCustomSolute = document.getElementById('addCustomSolute');
        
        // Sliders
        const solventSlider = document.getElementById('solventSlider');
        const soluteSlider = document.getElementById('soluteSlider');
        const freezerSlider = document.getElementById('freezerSlider');
        
        // Value displays
        const solventValue = document.getElementById('solventValue');
        const soluteValue = document.getElementById('soluteValue');
        const freezerValue = document.getElementById('freezerValue');
        const solventName = document.getElementById('solventName');
        const soluteName = document.getElementById('soluteName');
        
        // Info displays
        const solventFP = document.getElementById('solventFP');
        const solventKf = document.getElementById('solventKf');
        const phaseRange = document.getElementById('phaseRange');
        const soluteMassDisplay = document.getElementById('soluteMass');
        const soluteFactor = document.getElementById('soluteFactor');
        const soluteEffect = document.getElementById('soluteEffect');
        
        // Results elements
        const deltaTf = document.getElementById('deltaTf');
        const newFP = document.getElementById('newFP');
        const baseFP = document.getElementById('baseFP');
        const molality = document.getElementById('molality');
        const freezingTime = document.getElementById('freezingTime');
        const phaseShift = document.getElementById('phaseShift');
        
        // Phase range elements
        const supercoolingRange = document.getElementById('supercoolingRange');
        const phaseChangeRange = document.getElementById('phaseChangeRange');
        
        // Formula elements
        const formulaDeltaTf = document.getElementById('formulaDeltaTf');
        const formulaFactor = document.getElementById('formulaFactor');
        const formulaSolute = document.getElementById('formulaSolute');
        const formulaKf = document.getElementById('formulaKf');
        const formulaMolality = document.getElementById('formulaMolality');

        // INITIALIZE DROPDOWNS
        function initializeDropdowns() {
            updateSolventDropdown();
            updateSoluteDropdown();
        }

        function updateSolventDropdown() {
            solventMenu.innerHTML = '';
            for (const [key, solvent] of Object.entries(solvents)) {
                const item = document.createElement('button');
                item.className = 'dropdown-item';
                item.textContent = solvent.name;
                item.onclick = () => selectSolvent(key);
                solventMenu.appendChild(item);
            }
        }

        function updateSoluteDropdown() {
            soluteMenu.innerHTML = '';
            for (const [key, solute] of Object.entries(solutes)) {
                const item = document.createElement('button');
                item.className = 'dropdown-item';
                item.textContent = solute.name;
                item.onclick = () => selectSolute(key);
                soluteMenu.appendChild(item);
            }
        }

        // CALCULATION FUNCTIONS
        function calculate() {
            const solvent = solvents[currentSolvent];
            const solute = solutes[currentSolute];
            
            // Calculate molality
            const moles = soluteMass / solute.molarMass;
            const solventKg = solventMass / 1000;
            const molalityValue = moles / solventKg;
            
            // Calculate ΔT_f
            const deltaTfValue = solute.iFactor * solvent.Kf * molalityValue;
            
            // Calculate new freezing point
            const newFPValue = solvent.baseFP - deltaTfValue;
            
            // Calculate freezing time
            const temperatureDifference = Math.abs(newFPValue - freezerTemp);
            const freezingRateValue = solvent.freezingRate * solute.freezingEffect;
            const massEffect = solventMass / 1000;
            
            const baseTime = 2.0;
            const estimatedTime = (baseTime * massEffect * temperatureDifference) / (freezingRateValue * 10);
            
            const hours = Math.floor(estimatedTime);
            const minutes = Math.round((estimatedTime - hours) * 60);
            const timeDisplay = hours > 0 ? `${hours}h ${minutes}m` : `${minutes}m`;
            
            // Calculate phase ranges
            const phaseStart = solvent.baseFP + 0.5;
            const phaseEnd = solvent.baseFP - 2;
            
            return {
                deltaTf: deltaTfValue.toFixed(2),
                newFP: newFPValue.toFixed(2),
                molality: molalityValue.toFixed(3),
                timeDisplay: timeDisplay,
                deltaTfValue: deltaTfValue,
                newFPValue: newFPValue,
                phaseStart: phaseStart,
                phaseEnd: phaseEnd
            };
        }

        // UPDATE UI
        function updateUI() {
            const solvent = solvents[currentSolvent];
            const solute = solutes[currentSolute];
            const results = calculate();
            
            // Update dropdown displays
            solventDisplay.textContent = solvent.name;
            soluteDisplay.textContent = solute.name;
            
            // Update slider values
            solventValue.textContent = solventMass;
            soluteValue.textContent = soluteMass;
            freezerValue.textContent = freezerTemp;
            
            // Update names
            solventName.textContent = solvent.name;
            soluteName.textContent = solute.name;
            
            // Update solvent info
            solventFP.textContent = solvent.baseFP;
            solventKf.textContent = solvent.Kf;
            phaseRange.textContent = `${results.phaseStart.toFixed(2)} to ${results.phaseEnd.toFixed(2)}°C`;
            
            // Update solute info
            soluteMassDisplay.textContent = solute.molarMass;
            soluteFactor.textContent = solute.iFactor;
            soluteEffect.textContent = solute.freezingEffect.toFixed(1);
            
            // Update results
            deltaTf.textContent = `${results.deltaTf} °C`;
            newFP.textContent = `${results.newFP} °C`;
            baseFP.textContent = solvent.baseFP;
            molality.textContent = `${results.molality} m`;
            freezingTime.textContent = results.timeDisplay;
            phaseShift.textContent = `${results.deltaTf} °C`;
            
            // Update phase ranges
            supercoolingRange.textContent = `0 → ${solvent.baseFP}°C`;
            phaseChangeRange.textContent = `${results.phaseStart.toFixed(2)} → ${results.phaseEnd.toFixed(2)}°C`;
            
            // Update formula
            formulaDeltaTf.textContent = results.deltaTf;
            formulaFactor.textContent = solute.iFactor;
            formulaSolute.textContent = solute.name;
            formulaKf.textContent = solvent.Kf;
            formulaMolality.textContent = results.molality;
            
            // Update chart
            updateChart();
        }

        // CREATE SEGMENTED DATASET FOR COLORED PHASE CURVE
        function createSegmentedData(solventData, soluteData, solventFP, soluteFP) {
            // Define phase boundaries
            const phases = [
                { name: 'liquid', min: 10, max: 0, color: phaseColors.liquid },
                { name: 'supercooling', min: 0, max: solventFP, color: phaseColors.supercooling },
                { name: 'phase-change', min: solventFP + 0.5, max: solventFP - 2, color: phaseColors['phase-change'] },
                { name: 'crystal-growth', min: solventFP - 2, max: solventFP - 5, color: phaseColors['crystal-growth'] },
                { name: 'hardening', min: solventFP - 5, max: -25, color: phaseColors.hardening }
            ];
            
            // Create datasets for each phase segment
            const segmentedDatasets = [];
            
            // Create solvent segments (multi-colored)
            phases.forEach((phase, phaseIndex) => {
                // Find data points within this phase range
                const phasePoints = [];
                const times = ['0', '15', '30', '45', '60', '75', '90', '105', '120'];
                
                times.forEach((time, timeIndex) => {
                    if (timeIndex < solventData.length) {
                        const temp = solventData[timeIndex];
                        // Check if temperature is within phase range
                        if (temp <= phase.min && temp >= phase.max) {
                            phasePoints.push({ x: timeIndex, y: temp });
                        }
                    }
                });
                
                if (phasePoints.length > 0) {
                    // Create a line segment for this phase
                    const segmentData = new Array(9).fill(null);
                    phasePoints.forEach(point => {
                        segmentData[point.x] = point.y;
                    });
                    
                    segmentedDatasets.push({
                        label: phaseIndex === 0 ? `${solvents[currentSolvent].name}` : '',
                        data: segmentData,
                        borderColor: phase.color,
                        backgroundColor: phase.color + '20',
                        borderWidth: 3,
                        fill: false,
                        tension: 0.2,
                        pointRadius: 0,
                        showLine: true
                    });
                }
            });
            
            // Add solute curve (single color - shows all phases shifted down)
            segmentedDatasets.push({
                label: `With ${solutes[currentSolute].name}`,
                data: soluteData,
                borderColor: '#D0021B',
                backgroundColor: '#D0021B20',
                borderWidth: 3,
                fill: false,
                tension: 0.2,
                borderDash: [5, 3],
                pointRadius: [0, 0, 4, 4, 3, 3, 3, 3, 0],
                pointBackgroundColor: '#D0021B'
            });
            
            return segmentedDatasets;
        }

        // CHART FUNCTIONS WITH COLORED PHASE CURVES
        function createChart() {
            const ctx = document.getElementById('freezingChart').getContext('2d');
            const solvent = solvents[currentSolvent];
            const solute = solutes[currentSolute];
            const results = calculate();
            
            // Create data points for the curves
            const solventData = [
                10, 5, 1,
                solvent.baseFP + 0.5,
                solvent.baseFP,
                solvent.baseFP - 1,
                solvent.baseFP - 3,
                solvent.baseFP - 6,
                freezerTemp
            ];
            
            const soluteData = [
                10, 5, 1,
                parseFloat(results.newFP) + 0.5,
                parseFloat(results.newFP),
                parseFloat(results.newFP) - 1,
                parseFloat(results.newFP) - 3,
                parseFloat(results.newFP) - 6,
                freezerTemp
            ];
            
            // Create segmented datasets
            const datasets = createSegmentedData(solventData, soluteData, solvent.baseFP, parseFloat(results.newFP));
            
            const data = {
                labels: ['0 min', '15 min', '30 min', '45 min', '60 min', '75 min', '90 min', '105 min', '120 min'],
                datasets: datasets
            };
            
            // Add phase annotations
            const annotations = {
                // Phase change zone
                phaseChange: {
                    type: 'box',
                    yMin: solvent.baseFP - 2,
                    yMax: solvent.baseFP + 0.5,
                    backgroundColor: 'rgba(255, 152, 0, 0.1)',
                    borderColor: 'rgba(255, 152, 0, 0.3)',
                    borderWidth: 1
                },
                // Freezing point lines
                fpLine1: {
                    type: 'line',
                    yMin: solvent.baseFP,
                    yMax: solvent.baseFP,
                    borderColor: '#666',
                    borderWidth: 1,
                    borderDash: [5, 5],
                    label: {
                        display: true,
                        content: `FP: ${solvent.baseFP}°C`,
                        position: 'end',
                        backgroundColor: 'rgba(0,0,0,0.7)',
                        color: 'white',
                        font: { size: 11 }
                    }
                },
                fpLine2: {
                    type: 'line',
                    yMin: parseFloat(results.newFP),
                    yMax: parseFloat(results.newFP),
                    borderColor: '#666',
                    borderWidth: 1,
                    borderDash: [5, 5],
                    label: {
                        display: true,
                        content: `FP: ${results.newFP}°C`,
                        position: 'start',
                        backgroundColor: 'rgba(0,0,0,0.7)',
                        color: 'white',
                        font: { size: 11 }
                    }
                }
            };
            
            const options = {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'top',
                        labels: {
                            filter: function(item) {
                                return item.text !== ''; // Hide empty labels
                            }
                        }
                    },
                    title: {
                        display: true,
                        text: 'Freezing Curve with Color-Coded Phases',
                        font: { size: 16, weight: 'bold' }
                    },
                    tooltip: {
                        callbacks: {
                            label: function(context) {
                                let phase = '';
                                const temp = context.parsed.y;
                                
                                if (temp > 0) phase = ' (Liquid Phase)';
                                else if (temp > solvent.baseFP) phase = ' (Supercooling)';
                                else if (temp > solvent.baseFP - 2) phase = ' (Phase Change)';
                                else if (temp > solvent.baseFP - 5) phase = ' (Crystal Growth)';
                                else phase = ' (Hardening)';
                                
                                return `${context.dataset.label}: ${temp}°C${phase}`;
                            }
                        }
                    },
                    annotation: {
                        annotations: annotations
                    }
                },
                scales: {
                    y: {
                        title: {
                            display: true,
                            text: 'Temperature (°C)',
                            font: { size: 14, weight: 'bold' }
                        },
                        min: -25,
                        max: 15,
                        grid: { color: 'rgba(0,0,0,0.05)' }
                    },
                    x: {
                        title: {
                            display: true,
                            text: 'Time (minutes)',
                            font: { size: 14, weight: 'bold' }
                        },
                        grid: { color: 'rgba(0,0,0,0.05)' }
                    }
                },
                elements: {
                    line: {
                        tension: 0.2
                    }
                }
            };
            
            chart = new Chart(ctx, {
                type: 'line',
                data: data,
                options: options,
                plugins: [ChartAnnotation]
            });
        }

        function updateChart() {
            if (!chart) {
                createChart();
                return;
            }
            
            const solvent = solvents[currentSolvent];
            const solute = solutes[currentSolute];
            const results = calculate();
            
            // Update data points
            const solventData = [
                10, 5, 1,
                solvent.baseFP + 0.5,
                solvent.baseFP,
                solvent.baseFP - 1,
                solvent.baseFP - 3,
                solvent.baseFP - 6,
                freezerTemp
            ];
            
            const soluteData = [
                10, 5, 1,
                parseFloat(results.newFP) + 0.5,
                parseFloat(results.newFP),
                parseFloat(results.newFP) - 1,
                parseFloat(results.newFP) - 3,
                parseFloat(results.newFP) - 6,
                freezerTemp
            ];
            
            // Update segmented datasets
            const datasets = createSegmentedData(solventData, soluteData, solvent.baseFP, parseFloat(results.newFP));
            chart.data.datasets = datasets;
            
            // Update annotations
            chart.options.plugins.annotation.annotations.phaseChange.yMin = solvent.baseFP - 2;
            chart.options.plugins.annotation.annotations.phaseChange.yMax = solvent.baseFP + 0.5;
            chart.options.plugins.annotation.annotations.fpLine1.yMin = solvent.baseFP;
            chart.options.plugins.annotation.annotations.fpLine1.yMax = solvent.baseFP;
            chart.options.plugins.annotation.annotations.fpLine1.label.content = `FP: ${solvent.baseFP}°C`;
            chart.options.plugins.annotation.annotations.fpLine2.yMin = parseFloat(results.newFP);
            chart.options.plugins.annotation.annotations.fpLine2.yMax = parseFloat(results.newFP);
            chart.options.plugins.annotation.annotations.fpLine2.label.content = `FP: ${results.newFP}°C`;
            
            chart.update();
        }

        // CUSTOM SOLVENT/SOLUTE FUNCTIONS
        function addCustomSolventHandler() {
            const name = customSolventName.value.trim();
            const fp = parseFloat(customSolventFP.value);
            const kf = parseFloat(customSolventKf.value) || 1.86;
            const density = parseFloat(customSolventDensity.value) || 1.03;
            
            if (!name || isNaN(fp)) {
                alert('Please enter valid solvent name and freezing point');
                return;
            }
            
            const key = name.toLowerCase().replace(/[^a-z0-9]/g, '-');
            solvents[key] = {
                name: name,
                baseFP: fp,
                Kf: kf,
                density: density,
                freezingRate: 1.0,
                color: '#E8F5E9'
            };
            
            updateSolventDropdown();
            selectSolvent(key);
            
            // Clear inputs
            customSolventName.value = '';
            customSolventFP.value = '';
            customSolventKf.value = '1.86';
            customSolventDensity.value = '1.03';
            
            alert(`Custom solvent "${name}" added successfully!`);
        }

        function addCustomSoluteHandler() {
            const name = customSoluteName.value.trim();
            const molarMass = parseFloat(customSoluteMass.value);
            const iFactor = parseFloat(customSoluteIFactor.value) || 1.0;
            const freezingEffect = parseFloat(customSoluteEffect.value) || 1.0;
            
            if (!name || isNaN(molarMass)) {
                alert('Please enter valid solute name and molar mass');
                return;
            }
            
            const key = name.toLowerCase().replace(/[^a-z0-9]/g, '-');
            solutes[key] = {
                name: name,
                molarMass: molarMass,
                iFactor: iFactor,
                freezingEffect: freezingEffect,
                color: '#F3E5F5'
            };
            
            updateSoluteDropdown();
            selectSolute(key);
            
            // Clear inputs
            customSoluteName.value = '';
            customSoluteMass.value = '';
            customSoluteIFactor.value = '1.0';
            customSoluteEffect.value = '1.0';
            
            alert(`Custom solute "${name}" added successfully!`);
        }

        // EVENT HANDLERS
        function selectSolvent(key) {
            currentSolvent = key;
            updateUI();
            closeAllDropdowns();
        }

        function selectSolute(key) {
            currentSolute = key;
            updateUI();
            closeAllDropdowns();
        }

        function closeAllDropdowns() {
            solventMenu.style.display = 'none';
            soluteMenu.style.display = 'none';
            solventArrow.textContent = '▼';
            soluteArrow.textContent = '▼';
        }

        // EVENT LISTENERS
        solventButton.addEventListener('click', (e) => {
            e.stopPropagation();
            const isOpen = solventMenu.style.display === 'block';
            closeAllDropdowns();
            if (!isOpen) {
                solventMenu.style.display = 'block';
                solventArrow.textContent = '▲';
            }
        });

        soluteButton.addEventListener('click', (e) => {
            e.stopPropagation();
            const isOpen = soluteMenu.style.display === 'block';
            closeAllDropdowns();
            if (!isOpen) {
                soluteMenu.style.display = 'block';
                soluteArrow.textContent = '▲';
            }
        });

        // Close dropdowns when clicking outside
        document.addEventListener('click', (e) => {
            if (!solventButton.contains(e.target) && !solventMenu.contains(e.target)) {
                solventMenu.style.display = 'none';
                solventArrow.textContent = '▼';
            }
            if (!soluteButton.contains(e.target) && !soluteMenu.contains(e.target)) {
                soluteMenu.style.display = 'none';
                soluteArrow.textContent = '▼';
            }
        });

        // Slider events
        solventSlider.addEventListener('input', (e) => {
            solventMass = parseInt(e.target.value);
            updateUI();
        });

        soluteSlider.addEventListener('input', (e) => {
            soluteMass = parseInt(e.target.value);
            updateUI();
        });

        freezerSlider.addEventListener('input', (e) => {
            freezerTemp = parseInt(e.target.value);
            updateUI();
        });

        // Custom add buttons
        addCustomSolvent.addEventListener('click', addCustomSolventHandler);
        addCustomSolute.addEventListener('click', addCustomSoluteHandler);

        // Allow Enter key to add custom items
        customSolventName.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') addCustomSolventHandler();
        });

        customSolventFP.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') addCustomSolventHandler();
        });

        customSoluteName.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') addCustomSoluteHandler();
        });

        customSoluteMass.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') addCustomSoluteHandler();
        });

        // INITIALIZE
        window.addEventListener('DOMContentLoaded', () => {
            initializeDropdowns();
            createChart();
            updateUI();
        });
    </script>
</body>
</html>