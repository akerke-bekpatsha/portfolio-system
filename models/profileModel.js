// Model: stores profile data in memory (JavaScript array)
let profiles = [
  {
    id: 1,
    name: 'Aigerim Sadykova',
    email: 'aigerim@example.com',
    professionalTitle: 'Frontend Developer',
    biography: 'Builds responsive web interfaces with HTML, CSS and JavaScript.'
  },
  {
    id: 2,
    name: 'Dias Nurlanov',
    email: 'dias@example.com',
    professionalTitle: 'Backend Developer',
    biography: 'Works with Node.js, Express and databases.'
  }
];

let nextId = 3;

const getAll = () => profiles;

const getById = (id) => profiles.find((p) => p.id === id);

const create = ({ name, email, professionalTitle, biography }) => {
  const profile = { id: nextId++, name, email, professionalTitle, biography };
  profiles.push(profile);
  return profile;
};

const update = (id, { name, email, professionalTitle, biography }) => {
  const profile = getById(id);
  if (!profile) return null;
  profile.name = name;
  profile.email = email;
  profile.professionalTitle = professionalTitle;
  profile.biography = biography;
  return profile;
};

const remove = (id) => {
  const index = profiles.findIndex((p) => p.id === id);
  if (index === -1) return null;
  return profiles.splice(index, 1)[0];
};

module.exports = { getAll, getById, create, update, remove };
