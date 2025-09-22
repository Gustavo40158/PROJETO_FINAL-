import {pool} from "../db.js";

// Criar nova série
export const createSerie = async (req, res) => {
  try {
    const { titulo, ano_lancamento, id_genero } = req.body;
    const [result] = await pool.query(
      "INSERT INTO series (titulo, ano_lancamento, id_genero) VALUES (?, ?, ?)",
      [titulo, ano_lancamento, id_genero]
    );
    res.status(201).json({ id: result.insertId, titulo, ano_lancamento, id_genero });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Listar todas as séries
export const getSeries = async (req, res) => {
  try {
    const [rows] = await pool.query(
      `SELECT s.id_serie, s.titulo, s.ano_lancamento, g.nome AS genero
       FROM series s
       JOIN generos g ON s.id_genero = g.id_genero`
    );
    res.json(rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Buscar série por ID
export const getSerieById = async (req, res) => {
  try {
    const { id } = req.params;
    const [rows] = await pool.query(
      `SELECT s.id_serie, s.titulo, s.ano_lancamento, g.nome AS genero
       FROM series s
       JOIN generos g ON s.id_genero = g.id_genero
       WHERE s.id_serie = ?`,
      [id]
    );
    if (rows.length === 0) return res.status(404).json({ message: "Série não encontrada" });
    res.json(rows[0]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Atualizar série
export const updateSerie = async (req, res) => {
  try {
    const { id } = req.params;
    const { titulo, ano_lancamento, id_genero } = req.body;
    const [result] = await pool.query(
      "UPDATE series SET titulo=?, ano_lancamento=?, id_genero=? WHERE id_serie=?",
      [titulo, ano_lancamento, id_genero, id]
    );
    if (result.affectedRows === 0) return res.status(404).json({ message: "Série não encontrada" });
    res.json({ id, titulo, ano_lancamento, id_genero });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Deletar série
export const deleteSerie = async (req, res) => {
  try {
    const { id } = req.params;
    const [result] = await pool.query("DELETE FROM series WHERE id_serie=?", [id]);
    if (result.affectedRows === 0) return res.status(404).json({ message: "Série não encontrada" });
    res.json({ message: "Série deletada com sucesso" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
