/** @type {import('umzug').Migration} */
export const up = async ({ context: queryInterface }) => {
  const { Sequelize } = queryInterface.sequelize;
  await queryInterface.createTable('users', {
    id: { type: Sequelize.DataTypes.UUID, defaultValue: Sequelize.fn('gen_random_uuid'), primaryKey: true, allowNull: false },
    email: { type: Sequelize.DataTypes.STRING, allowNull: false, unique: true },
    password_hash: { type: Sequelize.DataTypes.STRING, allowNull: false },
    name: { type: Sequelize.DataTypes.STRING, allowNull: true },
    created_at: { type: Sequelize.DataTypes.DATE, allowNull: false, defaultValue: Sequelize.fn('NOW') },
    updated_at: { type: Sequelize.DataTypes.DATE, allowNull: false, defaultValue: Sequelize.fn('NOW') }
  });

  // Trigger to auto-update updated_at (optional)
  await queryInterface.sequelize.query(`
    CREATE OR REPLACE FUNCTION set_timestamp() RETURNS TRIGGER AS $$
    BEGIN NEW.updated_at = NOW(); RETURN NEW; END; $$ LANGUAGE plpgsql;
  `);
  await queryInterface.sequelize.query(`
    CREATE TRIGGER users_set_timestamp BEFORE UPDATE ON users
    FOR EACH ROW EXECUTE PROCEDURE set_timestamp();
  `);
};

export const down = async ({ context: queryInterface }) => {
  await queryInterface.dropTable('users');
  await queryInterface.sequelize.query(`DROP FUNCTION IF EXISTS set_timestamp();`);
};
