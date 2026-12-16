
import { UsersRound } from "lucide-react";

const services = [
  {
    title: "App Design",
    description:
      "Designing clean, intuitive mobile apps with seamless user experiences.",
  },
  {
    title: "Web Design",
    description:
      "Creating modern and responsive websites with beautiful user experiences.",
  },
  {
    title: "UI/UX Design",
    description:
      "Designing intuitive interfaces that make digital products easy to use.",
  },
  {
    title: "Graphic Design",
    description:
      "Creating attractive visual designs for brands and digital platforms.",
  },
  {
    title: "Prototyping",
    description:
      "Building interactive prototypes to demonstrate digital product ideas.",
  },
  {
    title: "Data Analytics",
    description:
      "Turning raw data into actionable insights for smarter business decisions.",
  },
];

export default function Services() {
  return (
    <section className="services-section" id="services">
      <div className="section-heading">
        <h2>Services</h2>
        <p>
          Lorem ipsum dolor sit amet consectetur.
          Imperdiet convallis blandit felis ligula aliquam
        </p>
      </div>

      <div className="services-grid">
        {services.map((service, index) => (
          <div className="service-card" key={index}>
            <UsersRound className="service-icon" size={35} />

            <h3>{service.title}</h3>

            <p>{service.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
