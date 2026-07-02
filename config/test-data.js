/**
 * Datos de prueba centralizados.
 * Modifica estos valores según tu API.
 */
const testData = {
  users: {
    valid: {
      name: 'John Doe',
      username: 'johndoe',
      email: 'johndoe@example.com',
      phone: '555-1234',
    },
    update: {
      name: 'John Updated',
      email: 'john.updated@example.com',
    },
    invalid: {
      name: '',
      email: 'not-an-email',
    },
  },

  posts: {
    valid: {
      title: 'My Test Post',
      body: 'This is the body of the test post.',
      userId: 1,
    },
    update: {
      title: 'Updated Title',
      body: 'Updated body content.',
    },
  },
};

module.exports = { testData };
