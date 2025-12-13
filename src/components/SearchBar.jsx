import React, { useState } from 'react';
import { CiSearch } from "react-icons/ci";
import { FaLocationArrow } from "react-icons/fa";
import { motion } from 'framer-motion';

const SearchBar = ({ onSearch, onLocation }) => {
    const [input, setInput] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (input.trim()) {
            onSearch(input);
            setInput('');
        }
    };

    return (
        <motion.div
            className="search-container"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
        >
            <form onSubmit={handleSubmit} className="search-bar">
                <input
                    type="text"
                    placeholder="Search city..."
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                />
                <button type="submit" aria-label="Search">
                    <CiSearch size={24} />
                </button>
            </form>
            <button
                className="location-btn"
                onClick={onLocation}
                aria-label="Use my location"
            >
                <FaLocationArrow size={18} />
            </button>
        </motion.div>
    );
};

export default SearchBar;
