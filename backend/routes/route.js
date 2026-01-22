const express = require('express');
const router = express.Router();

function dbQuery(db, sql, params = []) {
  return new Promise((resolve, reject) => {
    db.query(sql, params, (err, result) => {
      if (err) reject(err);
      else resolve(result);
    });
  });
}

function dbExec(db, sql, params = []) {
  return new Promise((resolve, reject) => {
    db.execute(sql, params, (err, result) => {
      if (err) reject(err);
      else resolve(result);
    });
  });
}

router.post('/login', async (req, res) => {
  const db = req.db;
  try {
    console.log('Received login request:', req.body);

    const { login, password } = req.body;

    if (!login || !password) {
      return res.status(400).json({
        success: false,
        error: 'Все поля обязательны для заполнения'
      });
    }

    if (typeof login !== 'string' || typeof password !== 'string') {
      return res.status(400).json({
        success: false,
        error: 'Неверный формат данных'
      });
    }

    const users = await dbQuery(db, 'SELECT * FROM USERS_TABLE WHERE EMAIL = ?', [login]);
    const user = users[0];

    if (user) {
      if (user.PASSWORD === password) {
        return res.json({
          success: true,
          message: 'Авторизация успешна',
          user: {
            email: user.EMAIL,
            id: user.ID
          }
        });
    } else {
        return res.status(401).json({
          success: false,
          error: 'Неверный пароль'
        });
      }
    } else {
      const [idRow] = await dbQuery(db, 'SELECT GEN_ID(GEN_USERS_TABLE_ID, 1) AS NEW_ID FROM RDB$DATABASE');
      const newId = idRow.NEW_ID;

      await dbExec(db, 
        'INSERT INTO USERS_TABLE (ID, EMAIL, "PASSWORD") VALUES (?, ?, ?)', 
        [newId, login, password]
      );

      return res.json({
        success: true,
        message: 'Пользователь успешно зарегистрирован',
        user: {
          email: login,
          id: newId
        }
      });
    }
  } catch (error) {
    console.error('Ошибка в /login:', error);
    return res.status(500).json({
      success: false,
      error: 'Ошибка сервера при обработке запроса'
    });
  }
});

module.exports = router;
