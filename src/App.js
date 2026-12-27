import React from 'react';
import { MotionConfig } from 'framer-motion';
import Layout from './components/Layout';
import GlobalStyle from './styles/GlobalStyle';
import './styles/fonts.css';

function App() {
    return (
        <MotionConfig reducedMotion="user">
            <GlobalStyle />
            <Layout />
        </MotionConfig>
    );
}

export default App;
