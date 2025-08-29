import React from 'react'
import Skip from '../componets/Skip'
import Header from '../componets/Header'
import Main from '../componets/Main'
import Intro from '../componets/Intro'
import Skill from '../componets/Skill'
import Site from '../componets/Site'
import Port from '../componets/Port'
import Contact from '../componets/Contact'
import Footer from '../componets/Footer'

const HomeView = () => {
    return (
        <>
            <Skip />
            <Header />
            <Header />
            <Main>
                <Intro />
                <Intro />
                <Skill />
                <Site />
                <Port />
                <Contact />
            </Main>

            <Footer />
        </>
    )
}

export default HomeView