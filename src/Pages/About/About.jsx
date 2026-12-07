import AboutCTA from "../../Component/About/AboutCTA";
import AboutHero from "../../Component/About/AboutHero";
import AboutTeam from "../../Component/About/AboutTeam";
import AboutValues from "../../Component/About/AboutValues";


export default function About() {
  return <>
  <main className="min-h-screen bg-[#0a0a0a] pt-20">
    <AboutHero/>
    <AboutValues/>
    <AboutTeam/>
    <AboutCTA/>
  </main>
  </>
}
