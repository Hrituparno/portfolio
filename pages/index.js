import Layout from '../components/Layout';
import Hero from '../components/Hero';
import Impact from '../components/Impact';
import StackBento from '../components/StackBento';
import Services from '../components/Services';
import Projects from '../components/Projects';
import WorkEthic from '../components/WorkEthic';

// Flow: Navbar → Hero + proof bar → Impact counters → Stack bento → Services → Projects → Work ethic → Footer
export default function Home() {
    return (
        <Layout>
            <Hero />
            <Impact />
            <StackBento />
            <Services />
            <Projects />
            <WorkEthic />
        </Layout>
    );
}

// Only this page's language is sent to the browser
export { contentProps as getStaticProps } from '../lib/content-server';
