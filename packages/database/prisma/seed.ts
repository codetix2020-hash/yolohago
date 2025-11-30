import { db } from "./client";

const categories = [
  { name: 'Pintura', slug: 'pintura', icon: 'Paintbrush', description: 'Pintura interior y exterior' },
  { name: 'Fontanería', slug: 'fontaneria', icon: 'Wrench', description: 'Reparaciones e instalaciones' },
  { name: 'Electricidad', slug: 'electricidad', icon: 'Zap', description: 'Instalaciones eléctricas' },
  { name: 'Jardinería', slug: 'jardineria', icon: 'Leaf', description: 'Mantenimiento de jardines' },
  { name: 'Carpintería', slug: 'carpinteria', icon: 'Hammer', description: 'Trabajos en madera' },
  { name: 'Mudanzas', slug: 'mudanzas', icon: 'Truck', description: 'Servicios de mudanza' },
  { name: 'Montaje Muebles', slug: 'montaje-muebles', icon: 'Package', description: 'Montaje y desmontaje' },
  { name: 'Reformas Baños', slug: 'reformas-banos', icon: 'Bath', description: 'Reformas integrales' },
  { name: 'Limpieza', slug: 'limpieza', icon: 'Sparkles', description: 'Limpieza profesional' },
];

async function main() {
  console.log('🌱 Seeding categories...');
  
  for (const category of categories) {
    await db.category.upsert({
      where: { slug: category.slug },
      update: {},
      create: category,
    });
  }
  
  console.log('✅ Categories seeded successfully!');
}

main()
  .catch((e) => {
    console.error('❌ Error seeding:', e);
    process.exit(1);
  })
  .finally(async () => {
    await db.$disconnect();
  });

