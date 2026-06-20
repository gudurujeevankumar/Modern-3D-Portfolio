import React, { useState, useEffect } from "react";
import { Canvas } from "@react-three/fiber";
import {
  Environment,
  ScrollControls,
  Scroll
} from "@react-three/drei";

import { Moon, Sun } from "lucide-react";


import Scene from "./components/Robot/RobotScene";

function App() {
  const [isDark, setIsDark] = useState(true);


  useEffect(() => {
    document.body.setAttribute(
      "data-theme",
      isDark ? "dark" : "light"
    );
  }, [isDark]);

  return (
    <>
      {/* 3D Background */}
      <div className="canvas-container">

        <Canvas
          dpr={[1, 2]}
          camera={{
            position: [0, 1, 6],
            fov: 40,
          }}
        >

          {/* Environment */}
          <Environment
            preset={isDark ? "night" : "studio"}
          />

          {/* Global Lights */}
          <ambientLight
            intensity={isDark ? 0.35 : 0.7}
          />

          <directionalLight
            position={[5, 5, 5]}
            intensity={isDark ? 1.2 : 1.8}
          />

          {/* Blue glow */}
          <pointLight
            position={[-3, 3, 3]}
            intensity={0.8}
            color="#00d9ff"
          />

          {/* Purple accent */}
          <pointLight
            position={[3, 1, 2]}
            intensity={0.4}
            color="#8b5cf6"
          />



          <ScrollControls pages={5} damping={0.25}>
            {/* Your 3D Bot */}
            <Scene isDark={isDark} />

            {/* HTML Overlay Content */}
            <Scroll html style={{ width: '100%' }}>
              <section style={{ alignItems: 'flex-start' }}>
                <h1 style={{ marginLeft: '10vw' }}>Section 1</h1>
                <p className="subtitle" style={{ marginLeft: '10vw' }}>Robot is on the right.</p>
              </section>

              <section style={{ alignItems: 'flex-end' }}>
                <h1 style={{ marginRight: '10vw' }}>Section 2</h1>
                <p className="subtitle" style={{ marginRight: '10vw' }}>Robot is on the left.</p>
              </section>

              <section style={{ alignItems: 'flex-start' }}>
                <h1 style={{ marginLeft: '10vw' }}>Section 3</h1>
                <p className="subtitle" style={{ marginLeft: '10vw' }}>Robot is on the right.</p>
              </section>

              <section style={{ alignItems: 'flex-end' }}>
                <h1 style={{ marginRight: '10vw' }}>Section 4</h1>
                <p className="subtitle" style={{ marginRight: '10vw' }}>Robot is on the left.</p>
              </section>

              <section style={{ alignItems: 'flex-start' }}>
                <h1 style={{ marginLeft: '10vw' }}>Section 5</h1>
                <p className="subtitle" style={{ marginLeft: '10vw' }}>Robot is on the right.</p>
              </section>
            </Scroll>
          </ScrollControls>





        </Canvas>
      </div>

      {/* UI Overlay */}
      <div className="ui-layer" style={{
        position: 'absolute',
        top: '20px',
        left: '85%',
        zIndex: 50,
        pointerEvents: 'auto'
      }}>
        <button
          onClick={() => setIsDark(!isDark)}
          style={{
            background: isDark ? 'rgba(15, 23, 42, 0.8)' : 'rgba(255, 255, 255, 0.8)',
            border: `1px solid ${isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)'}`,
            color: isDark ? '#fff' : '#000',
            padding: '10px 20px',
            borderRadius: '50px',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            fontWeight: 'bold',
            fontFamily: 'sans-serif',
            backdropFilter: 'blur(10px)',
            boxShadow: '0 4px 15px rgba(0,0,0,0.1)',
            transition: 'all 0.3s ease'
          }}
        >
          {isDark ? <Sun size={18} /> : <Moon size={18} />}
          {isDark ? "Light Mode" : "Dark Mode"}
        </button>
      </div>



    </>
  );
}

export default App;