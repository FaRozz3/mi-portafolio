import { useState } from "react";
import { motion } from "framer-motion";
import styles from "./Contact.module.css";

const initial = { nombre: "", email: "", mensaje: "" };

export default function Contact() {
  const [form, setForm] = useState(initial);
  const [sent, setSent] = useState(false);

  const handleChange = (e) =>
    setForm((p) => ({ ...p, [e.target.name]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
    setForm(initial);
    setTimeout(() => setSent(false), 3000);
  };

  return (
    <section id="contacto" className={styles.section}>
      <div className="container">
        <motion.h2
          className={styles.heading}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        >
          Contacto
        </motion.h2>

        <motion.form
          className={styles.form}
          onSubmit={handleSubmit}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5, ease: "easeOut", delay: 0.1 }}
        >
          <div className={styles.field}>
            <input
              type="text"
              name="nombre"
              placeholder="Nombre"
              value={form.nombre}
              onChange={handleChange}
              className={styles.input}
              required
            />
          </div>

          <div className={styles.field}>
            <input
              type="email"
              name="email"
              placeholder="Email"
              value={form.email}
              onChange={handleChange}
              className={styles.input}
              required
            />
          </div>

          <div className={styles.field}>
            <textarea
              name="mensaje"
              placeholder="Mensaje"
              rows={4}
              value={form.mensaje}
              onChange={handleChange}
              className={styles.textarea}
              required
            />
          </div>

          <button type="submit" className={styles.btn}>
            {sent ? "Enviado" : "Enviar mensaje"}
          </button>
        </motion.form>
      </div>
    </section>
  );
}
