/* eslint-disable no-unused-vars */
import {
  AppBar, Toolbar, Typography, Button,
  Container, Grid, Card, CardContent
} from "@mui/material";
import GitHubIcon from "@mui/icons-material/GitHub";
import { motion } from "framer-motion";
import ThreeScene from "./ThreeScene";
import ParticlesBG from "./ParticlesBG";

const projects = [
  {
    title: "AI Code Intelligence",
    desc: "LLM + RAG based code understanding",
    link: "https://github.com/RudranilDutta"
  },
  {
    title: "System Design Simulator",
    desc: "Text → scalable architecture",
    link: "https://github.com/RudranilDutta"
  },
  {
    title: "IT Helpdesk",
    desc: "Full-stack ticket system",
    link: "https://github.com/RudranilDutta"
  }
];

export default function App() {

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div style={{ color: "white" }}>

      <ParticlesBG />
      <ThreeScene />

      {/* NAVBAR */}
      <AppBar position="sticky" sx={{
        background: "rgba(0,0,0,0.4)",
        backdropFilter: "blur(12px)"
      }}>
        <Toolbar>
          <Typography sx={{ flexGrow: 1 }}>Rudranil Dutta</Typography>
          <Button onClick={() => scrollTo("projects")} color="inherit">Projects</Button>
          <Button onClick={() => scrollTo("skills")} color="inherit">Skills</Button>
          <Button onClick={() => scrollTo("contact")} color="inherit">Contact</Button>
        </Toolbar>
      </AppBar>

      <Container>

        {/* HERO */}
        <motion.div
          initial={{ opacity: 0, y: 80 }}
          animate={{ opacity: 1, y: 0 }}
          style={{ padding: "120px 0", textAlign: "center" }}
        >
          <h1 style={{
            fontSize: "60px",
            textShadow: "0 0 20px #38bdf8"
          }}>
            Rudranil Dutta
          </h1>

          <p style={{ color: "#cbd5f5" }}>
            Full Stack Developer | AI Systems Builder
          </p>

          <Button
            variant="contained"
            sx={{
              mt: 4,
              background: "#38bdf8",
              boxShadow: "0 0 20px #38bdf8"
            }}
            href="/resume.pdf"
            download
          >
            Download Resume
          </Button>
        </motion.div>

        {/* PROJECTS */}
        <div id="projects" style={{ padding: "80px 0" }}>
          <Typography variant="h4">Projects</Typography>

          <Grid container spacing={4} sx={{ mt: 2 }}>
            {projects.map((p, i) => (
              <Grid item xs={12} md={4} key={i}>
                <motion.div whileHover={{ scale: 1.1 }}>
                  <Card sx={{
                    background: "rgba(255,255,255,0.05)",
                    backdropFilter: "blur(20px)",
                    border: "1px solid rgba(56,189,248,0.3)",
                    boxShadow: "0 0 20px rgba(56,189,248,0.2)",
                    color: "white"
                  }}>
                    <CardContent>
                      <Typography variant="h6">{p.title}</Typography>
                      <Typography>{p.desc}</Typography>
                      <Button
                        startIcon={<GitHubIcon />}
                        href={p.link}
                        target="_blank"
                        sx={{ mt: 2 }}
                      >
                        GitHub
                      </Button>
                    </CardContent>
                  </Card>
                </motion.div>
              </Grid>
            ))}
          </Grid>
        </div>

        {/* SKILLS */}
        <div id="skills" style={{ padding: "80px 0" }}>
          <Typography variant="h4">Skills</Typography>
          <Typography sx={{ mt: 2 }}>
            Java, Python, React, Node.js, MySQL, DSA, OS, DBMS
          </Typography>
        </div>

        {/* CONTACT */}
        <div id="contact" style={{ padding: "80px 0" }}>
          <Typography variant="h4">Contact</Typography>
          <Typography sx={{ mt: 2 }}>
            rudranildutta1806@gmail.com
          </Typography>
        </div>

      </Container>
    </div>
  );
}