import {pool} from "../db.js";

// Criar novo gênero
export const createGenero = async (req, res) => {
  try {
    const { nome } = req.body;
    const [result] = await pool.query(
      "INSERT INTO generos (nome) VALUES (?)",
      [nome]
    );
    res.status(201).json({ id: result.insertId, nome });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Listar todos os gêneros
export const getGeneros = async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT * FROM generos");
    res.json(rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Buscar gênero por ID
export const getGeneroById = async (req, res) => {
  try {
    const { id } = req.params;
    const [rows] = await pool.query(
      "SELECT * FROM generos WHERE id_genero = ?",
      [id]
    );
    if (rows.length === 0) return res.status(404).json({ message: "Gênero não encontrado" });
    res.json(rows[0]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Atualizar gênero
export const updateGenero = async (req, res) => {
  try {
    const { id } = req.params;
    const { nome } = req.body;
    const [result] = await pool.query(
      "UPDATE generos SET nome=? WHERE id_genero=?",
      [nome, id]
    );
    if (result.affectedRows === 0) return res.status(404).json({ message: "Gênero não encontrado" });
    res.json({ id, nome });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Deletar gênero
export const deleteGenero = async (req, res) => {
  try {
    const { id } = req.params;
    const [result] = await pool.query("DELETE FROM generos WHERE id_genero=?", [id]);
    if (result.affectedRows === 0) return res.status(404).json({ message: "Gênero não encontrado" });
    res.json({ message: "Gênero deletado com sucesso" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
