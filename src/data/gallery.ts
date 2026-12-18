import type { ImageMetadata } from 'astro';

// Fotos: src/assets/img/galeria/NN-nome.jpg (a ordem segue o número do arquivo).
const files = import.meta.glob<{ default: ImageMetadata }>('../assets/img/galeria/*.jpg', { eager: true });

const captions: Record<string, string> = {
  'corte-masculino-acabamento-nuca': 'Corte masculino com acabamento na nuca na Over Barber Conceito',
  'barbeiro-atendendo-cliente-salao': 'Barbeiro atendendo cliente no salão da Over Barber Conceito',
  'cliente-perfil-corte-e-barba': 'Cliente de perfil com corte e barba alinhados na Over Barber Conceito',
  'cliente-satisfeito-cadeira': 'Cliente sorrindo na cadeira depois do corte na Over Barber Conceito',
  'barba-toalha-quente-ferramentas': 'Barba com toalha quente, máquinas e tesouras: o ritual da Over Barber Conceito',
  'equipe-e-detalhes-over': 'Equipe, toalha quente e detalhes do atendimento na Over Barber Conceito',
  'barba-na-navalha-detalhes': 'Barba desenhada na navalha com cuidado nos detalhes',
  'antes-e-depois-corte-oculos': 'Antes e depois de corte masculino na Over Barber Conceito, em Fortaleza',
  'antes-e-depois-corte-masculino': 'Antes e depois de corte masculino com volume na Over Barber Conceito',
  'corte-masculino-de-perfil-cabelo-ondulado': 'Corte masculino de perfil com cabelo ondulado na Over Barber Conceito, em Fortaleza',
  'corte-masculino-lateral-baixa-e-bigode': 'Corte masculino com lateral baixa e bigode na Over Barber Conceito, barbearia no Meireles',
  'corte-na-tesoura-preto-e-branco': 'Corte na tesoura em preto e branco na Over Barber Conceito, barbearia no Meireles',
  'cliente-sorrindo-corte-e-barba': 'Cliente sorrindo com corte masculino e barba alinhada na Over Barber Conceito',
  'cliente-de-perfil-corte-e-barba-espelhos': 'Cliente de perfil com corte e barba feitos na Over Barber Conceito, em Fortaleza',
  'cadeiras-do-salao': 'Cadeiras e bancada do salão da Over Barber Conceito, barbearia no Meireles',
  'equipe-visual-renovado': 'Barbeiros atendendo clientes no salão da Over Barber Conceito',
  'corte-jovem-penteado-lateral': 'Corte masculino jovem com lateral baixa e topo penteado na Over Barber Conceito',
};

export const galleryPhotos = Object.entries(files)
  .sort(([a], [b]) => a.localeCompare(b))
  .map(([path, mod]) => {
    const slug = path.split('/').pop()!.replace(/^\d+-/, '').replace(/\.jpg$/, '');
    return { slug, image: mod.default, alt: captions[slug] ?? 'Foto da Over Barber Conceito' };
  });

// Vídeos: public/galeria/<slug>.mp4 + <slug>.webp (capa). Comprimidos para ~960 px e áudio leve.
export const galleryVideos: { slug: string; title: string; description: string; landscape?: boolean }[] = [
  { slug: 'video-tour-barbearia-meireles', title: 'Tour pela Over Barber Conceito', description: 'Um passeio pela Over, na Av. Dom Luís: fachada, salão, café e atendimento.' },
  { slug: 'video-fachada-valet-salao', title: 'Da fachada à cadeira', description: 'O valet na porta, o salão e o atendimento da Over Barber Conceito.' },
  { slug: 'video-historia-over-avenida-dom-luis', title: 'A Over na Av. Dom Luís', description: 'Como nasceu o conceito da Over Barber na Av. Dom Luís, no Meireles.' },
  { slug: 'video-conhecendo-a-over', title: 'Conhecendo a Over', description: 'Estrutura, serviços e o cuidado com cada cliente, inclusive as crianças.' },
  { slug: 'video-equipe-barbearia-meireles', title: 'A equipe da Over', description: 'Os barbeiros da Over em ação.' },
  { slug: 'video-transformacao-corte-masculino', title: 'Transformação no corte', description: 'Corte masculino do começo ao fim, com visagismo e acabamento.' },
  { slug: 'video-corte-masculino-visagismo', title: 'Corte com visagismo', description: 'O barbeiro explica as escolhas do corte para o formato do rosto do cliente.' },
  { slug: 'video-corte-cabelo-ondulado', title: 'Corte em cabelo ondulado', description: 'Corte e finalização em cabelo com ondulação natural.' },
  { slug: 'video-corte-classico-penteado', title: 'Corte clássico penteado', description: 'Corte social clássico com penteado e barba alinhada.' },
  { slug: 'video-corte-tesoura-maquina', title: 'Tesoura e máquina', description: 'Corte masculino com tesoura e máquina, passo a passo.' },
  { slug: 'video-corte-e-barba-cliente', title: 'Corte e barba', description: 'Atendimento completo de corte e barba na Over Barber Conceito.' },
  { slug: 'video-corte-e-barba-visagismo', title: 'Cabelo e barba no detalhe', description: 'Corte, barba e acabamento com atenção aos detalhes.' },
  { slug: 'video-barba-toalha-quente', title: 'Barba com toalha quente', description: 'Barba na navalha com toalha quente: o ritual da barboterapia.' },
  { slug: 'video-cliente-e-barbeiro', title: 'Cliente e barbeiro', description: 'A relação de confiança entre cliente e barbeiro na Over.' },
  { slug: 'video-depoimento-cliente', title: 'Depoimento de cliente', description: 'Cliente conta como foi a experiência na Over.' },
  { slug: 'video-depoimento-cliente-cadeira', title: 'Depoimento na cadeira', description: 'Cliente fala sobre o atendimento da Over Barber Conceito.', landscape: true },
  { slug: 'video-ambiente-lavatorio-bar', title: 'O ambiente da Over', description: 'Lavatório, bar e os detalhes do espaço da barbearia.', landscape: true },
  { slug: 'video-pacotes-combos', title: 'Pacotes e combos', description: 'Os pacotes Over Essence, Select e Privilege apresentados no salão.' },
  { slug: 'video-dia-do-noivo', title: 'Dia do Noivo', description: 'A preparação do noivo e dos convidados na Over Barber Conceito.' },
  { slug: 'video-toalha-quente-e-navalha', title: 'Barba com toalha quente e navalha', description: 'Toalha quente, navalha e o acabamento da barba no salão da Over.' },
  { slug: 'video-corte-tesoura-e-pente', title: 'Corte na tesoura e pente', description: 'O barbeiro da Over trabalhando o corte com tesoura e pente.' },
  { slug: 'video-clientes-contam-experiencia', title: 'Clientes contam a experiência', description: 'Clientes falam sobre o atendimento da Over Barber Conceito.' },
  { slug: 'video-atendimento-no-salao', title: 'Atendimento no salão', description: 'Clientes e barbeiros no dia a dia do salão da Over.' },
  { slug: 'video-barbeiro-e-cliente-conversa', title: 'Conversa na cadeira', description: 'Barbeiro e cliente conversando durante o atendimento na Over.' },
  { slug: 'video-salao-em-movimento', title: 'O salão em movimento', description: 'Uma visão geral do salão da Over Barber Conceito com a equipe atendendo.', landscape: true },
  { slug: 'video-barbeiros-da-over', title: 'Os barbeiros da Over', description: 'Os barbeiros da Over apresentados no salão.' },
  { slug: 'video-corte-barba-e-detalhes', title: 'Corte, barba e detalhes', description: 'Corte, barba e detalhes do salão da Over, com a marca Conceito.' },
  { slug: 'video-clientes-no-salao', title: 'Clientes no salão', description: 'Atendimento de corte, barba e cuidado com o cabelo no salão da Over.' },
  { slug: 'video-corte-tesoura-e-pente-passo-a-passo', title: 'Corte passo a passo', description: 'O corte masculino na tesoura e pente, do começo ao acabamento.' },
  { slug: 'video-atendimento-e-conversa', title: 'Atendimento e conversa', description: 'Um cliente atendido na cadeira e conversando com a equipe da Over.' },
  { slug: 'video-bom-atendimento-essencial', title: 'O bom atendimento é o essencial', description: 'Como é o atendimento na Over Barber Conceito, barbearia no Meireles.' },
  { slug: 'video-cuidado-facial-com-vapor', title: 'Cuidado facial com vapor', description: 'Vapor, cuidado com o rosto e o cliente satisfeito na Over.' },
  { slug: 'video-resultado-corte-e-barba', title: 'Resultado do corte e da barba', description: 'O cliente com o corte e a barba prontos na Over Barber Conceito.' },
  { slug: 'video-valet-gratuito-e-eventos', title: 'Valet gratuito e eventos', description: 'Valet gratuito na porta e os eventos da Over.' },
  { slug: 'video-finalizacao-e-acabamento', title: 'Finalização e acabamento', description: 'Finalização do cabelo e acabamento do corte masculino.' },
  { slug: 'video-corte-degrade-no-salao', title: 'Corte e degradê no salão', description: 'Corte com degradê e acabamento no salão da Over.' },
  { slug: 'video-cliente-aprova-o-corte', title: 'Cliente aprova o corte', description: 'Cliente conferindo o resultado do corte e da barba na Over.' },
  { slug: 'video-clima-do-salao', title: 'O clima do salão', description: 'Barba com toalha quente, conversa e o clima do salão da Over.' },
  { slug: 'video-vapor-e-toalha-quente', title: 'Vapor e toalha quente', description: 'Vapor e toalha quente no cuidado com a barba na Over.' },
];
