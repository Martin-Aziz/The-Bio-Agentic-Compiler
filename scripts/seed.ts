import bcrypt from 'bcryptjs';

const passwordHash = bcrypt.hashSync('NucleusPass123', 12);

console.log(
  JSON.stringify(
    {
      email: 'scientist@nucleus.local',
      password: 'NucleusPass123',
      passwordHash
    },
    null,
    2
  )
);
