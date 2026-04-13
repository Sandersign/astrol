// Dados estruturados para o site de Astrologia - Astro Mystic

const astroData = {
  signos: [
    {
      id: 'aries',
      nome: 'Áries',
      simbolo: '♈',
      periodo: '21/03 - 19/04',
      elemento: 'fogo',
      modalidade: 'cardinal',
      planetaRegente: 'Marte',
      cor: 'Vermelho',
      pedra: 'Rubi',
      diaSemana: 'Terça-feira',
      personalidade: 'Corajoso, determinado, confiante, entusiasta, otimista, honesto e apaixonado.',
      pontosFortes: 'Coragem, determinação, confiança, entusiasmo, otimismo, honestidade e paixão.',
      pontosFracos: 'Impaciência, mau humor, impulsividade, agressividade e tendência a ser egoísta.',
      gostaDe: 'Conforto em usar roupas que destacam seu estilo, atividades físicas, esportes individuais, desafios e liderança.',
      naoGostaDe: 'Inatividade, atrasos, trabalho que não exige esforço e pessoas que questionam sua autoridade.',
      compatibilidadeAlta: ['Leão', 'Sagitário', 'Gêmeos', 'Aquário'],
      compatibilidadeMedia: ['Libra', 'Aquário', 'Gêmeos'],
      compatibilidadeBaixa: ['Câncer', 'Capricórnio'],
      descricao: 'Áries é o primeiro signo do zodíaco, representando o início de um novo ciclo. Nativos de Áries são conhecidos por sua energia vibrante, coragem e espírito pioneiro. São líderes naturais que não têm medo de tomar a iniciativa e enfrentar desafios de frente.'
    },
    {
      id: 'touro',
      nome: 'Touro',
      simbolo: '♉',
      periodo: '20/04 - 20/05',
      elemento: 'terra',
      modalidade: 'fixo',
      planetaRegente: 'Vênus',
      cor: 'Verde',
      pedra: 'Esmeralda',
      diaSemana: 'Sexta-feira',
      personalidade: 'Confiável, paciente, prático, devoto, responsável e estável.',
      pontosFortes: 'Confiabilidade, paciência, praticidade, devoção, responsabilidade e estabilidade.',
      pontosFracos: 'Teimosia, possessividade e resistência a mudanças.',
      gostaDe: 'Jardinagem, culinária, música, romance, roupas de alta qualidade e momentos ao ar livre.',
      naoGostaDe: 'Mudanças repentinas, complicações, insegurança e posse de qualquer tipo.',
      compatibilidadeAlta: ['Virgem', 'Capricórnio', 'Câncer', 'Peixes'],
      compatibilidadeMedia: ['Câncer', 'Virgem', 'Capricórnio', 'Peixes'],
      compatibilidadeBaixa: ['Leão', 'Aquário'],
      descricao: 'Touro é um signo de terra conhecido por sua natureza prática e grounded. Nativos de Touro valorizam estabilidade, segurança e os prazeres da vida. São leais, pacientes e têm um forte apreço pela beleza e conforto material.'
    },
    {
      id: 'gemeos',
      nome: 'Gêmeos',
      simbolo: '♊',
      periodo: '21/05 - 20/06',
      elemento: 'ar',
      modalidade: 'mutável',
      planetaRegente: 'Mercúrio',
      cor: 'Amarelo',
      pedra: 'Ágata',
      diaSemana: 'Quarta-feira',
      personalidade: 'Curioso, adaptável, versátil, comunicativo, inteligente e afetuoso.',
      pontosFortes: 'Curiosidade, adaptabilidade, versatilidade, comunicação, inteligência e afeto.',
      pontosFracos: 'Nervosismo, inconsistência e indecisão.',
      gostaDe: 'Música, aulas, leitura, conversas inteligentes e viagens curtas.',
      naoGostaDe: 'Solidão, repetição e rotina.',
      compatibilidadeAlta: ['Libra', 'Aquário', 'Áries', 'Leão'],
      compatibilidadeMedia: ['Áries', 'Leão', 'Libra', 'Aquário'],
      compatibilidadeBaixa: ['Virgem', 'Peixes'],
      descricao: 'Gêmeos é um signo de ar regido por Mercúrio, o planeta da comunicação. Nativos de Gêmeos são conhecidos por sua curiosidade insaciável, versatilidade e habilidade de se adaptar a diferentes situações. São comunicadores naturais com mente ágil.'
    },
    {
      id: 'cancer',
      nome: 'Câncer',
      simbolo: '♋',
      periodo: '21/06 - 22/07',
      elemento: 'água',
      modalidade: 'cardinal',
      planetaRegente: 'Lua',
      cor: 'Branco',
      pedra: 'Pérola',
      diaSemana: 'Segunda-feira',
      personalidade: 'Tenaz, imaginativo, leal, emocional, simpático e persuasivo.',
      pontosFortes: 'Tenacidade, imaginação, lealdade, emoção, simpatia e persuasão.',
      pontosFracos: 'Desconfiança, mudança de humor, dependência e insegurança.',
      gostaDe: 'Arte, hobbies caseiros, relaxar perto ou na água, ajudar amigos e comer com entes queridos.',
      naoGostaDe: 'Estranhos, revelações pessoais e críticas à família.',
      compatibilidadeAlta: ['Escorpião', 'Peixes', 'Touro', 'Virgem'],
      compatibilidadeMedia: ['Touro', 'Virgem', 'Escorpião', 'Peixes'],
      compatibilidadeBaixa: ['Áries', 'Libra'],
      descricao: 'Câncer é um signo de água profundamente emocional e intuitivo. Nativos de Câncer são conhecidos por sua natureza cuidadora, lealdade familiar e forte conexão com o lar. São empáticos e protectores com aqueles que amam.'
    },
    {
      id: 'leao',
      nome: 'Leão',
      simbolo: '♌',
      periodo: '23/07 - 22/08',
      elemento: 'fogo',
      modalidade: 'fixo',
      planetaRegente: 'Sol',
      cor: 'Dourado',
      pedra: 'Rubi',
      diaSemana: 'Domingo',
      personalidade: 'Criativo, apaixonado, generoso, caloroso, alegre e humorístico.',
      pontosFortes: 'Criatividade, paixão, generosidade, calor, alegria e senso de humor.',
      pontosFracos: 'Arrogância, teimosia, preguiça e inflexibilidade.',
      gostaDe: 'Teatro, férias, celebrar, atividades ao ar livre, ser admirado e coisas caras.',
      naoGostaDe: 'Ser ignorado, enfrentar dificuldades e não ser adorado.',
      compatibilidadeAlta: ['Áries', 'Sagitário', 'Gêmeos', 'Libra'],
      compatibilidadeMedia: ['Áries', 'Sagitário', 'Gêmeos', 'Libra'],
      compatibilidadeBaixa: ['Touro', 'Escorpião'],
      descricao: 'Leão é um signo de fogo regido pelo Sol, simbolizando vitalidade e criatividade. Nativos de Leão são carismáticos, confiantes e naturalmente atraem atenção. São generosos, leais e têm um forte senso de orgulho e dignidade.'
    },
    {
      id: 'virgem',
      nome: 'Virgem',
      simbolo: '♍',
      periodo: '23/08 - 22/09',
      elemento: 'terra',
      modalidade: 'mutável',
      planetaRegente: 'Mercúrio',
      cor: 'Bege',
      pedra: 'Safira',
      diaSemana: 'Quarta-feira',
      personalidade: 'Leal, analítico, gentil, trabalhador e prático.',
      pontosFortes: 'Lealdade, análise, gentileza, trabalho duro e praticidade.',
      pontosFracos: 'Timidez, preocupação excessiva, crítica severa e foco excessivo em detalhes.',
      gostaDe: 'Animais, comida saudável, livros, natureza e organização.',
      naoGostaDe: 'Grosseria, pedir ajuda e chamar atenção.',
      compatibilidadeAlta: ['Touro', 'Capricórnio', 'Câncer', 'Escorpião'],
      compatibilidadeMedia: ['Touro', 'Capricórnio', 'Câncer', 'Escorpião'],
      compatibilidadeBaixa: ['Sagitário', 'Gêmeos'],
      descricao: 'Virgem é um signo de terra conhecido por sua atenção aos detalhes e natureza analítica. Nativos de Virgem são práticos, organizados e têm um forte desejo de servir aos outros. São perfeccionistas com alto senso de responsabilidade.'
    },
    {
      id: 'libra',
      nome: 'Libra',
      simbolo: '♎',
      periodo: '23/09 - 22/10',
      elemento: 'ar',
      modalidade: 'cardinal',
      planetaRegente: 'Vênus',
      cor: 'Rosa',
      pedra: 'Opala',
      diaSemana: 'Sexta-feira',
      personalidade: 'Cooperativo, diplomático, gracioso, justo e social.',
      pontosFortes: 'Cooperação, diplomacia, graça, justiça e sociabilidade.',
      pontosFracos: 'Indecisão, evita confrontos, carrega rancor e auto-piedade.',
      gostaDe: 'Harmonia com outros, dividir ideias, atividade física ao ar livre e evitar confrontos.',
      naoGostaDe: 'Violência, injustiça, barulho e conformidade.',
      compatibilidadeAlta: ['Gêmeos', 'Aquário', 'Leão', 'Sagitário'],
      compatibilidadeMedia: ['Gêmeos', 'Aquário', 'Leão', 'Sagitário'],
      compatibilidadeBaixa: ['Câncer', 'Capricórnio'],
      descricao: 'Libra é um signo de ar regido por Vênus, focado em equilíbrio, harmonia e justiça. Nativos de Libra são diplomáticos, charmosos e buscam sempre a paz. Valorizam relacionamentos e têm forte senso estético.'
    },
    {
      id: 'escorpiao',
      nome: 'Escorpião',
      simbolo: '♏',
      periodo: '23/10 - 21/11',
      elemento: 'água',
      modalidade: 'fixo',
      planetaRegente: 'Plutão',
      cor: 'Preto',
      pedra: 'Topázio',
      diaSemana: 'Terça-feira',
      personalidade: 'Engenhoso, corajoso, apaixonado, obstinado e verdadeiro.',
      pontosFortes: 'Engenho, coragem, paixão, determinação e veracidade.',
      pontosFracos: 'Desconfiança, ciúmes, segredos e comportamento vingativo.',
      gostaDe: 'Verdade, fatos, razão, investigação e controle intenso.',
      naoGostaDe: 'Desonestidade, revelar segredos e pessoas passivas.',
      compatibilidadeAlta: ['Câncer', 'Peixes', 'Virgem', 'Capricórnio'],
      compatibilidadeMedia: ['Câncer', 'Peixes', 'Virgem', 'Capricórnio'],
      compatibilidadeBaixa: ['Leão', 'Aquário'],
      descricao: 'Escorpião é um signo de água intenso e transformador. Nativos de Escorpião são passionais, determinados e possuem profunda intuição. São misteriosos, leais e buscam sempre a verdade por trás das aparências.'
    },
    {
      id: 'sagitario',
      nome: 'Sagitário',
      simbolo: '♐',
      periodo: '22/11 - 21/12',
      elemento: 'fogo',
      modalidade: 'mutável',
      planetaRegente: 'Júpiter',
      cor: 'Roxo',
      pedra: 'Turquesa',
      diaSemana: 'Quinta-feira',
      personalidade: 'Generoso, idealista, grande senso de humor, independente e aventureiro.',
      pontosFortes: 'Generosidade, idealismo, senso de humor, independência e aventura.',
      pontosFracos: 'Promete mais do que pode cumprir, impaciente e fala sem pensar.',
      gostaDe: 'Liberdade, viajar, filosofia, estar ao ar livre e explorar novas culturas.',
      naoGostaDe: 'Pessoas pegajosas, sendo restringido, detalhes fora do lugar e rotinas.',
      compatibilidadeAlta: ['Áries', 'Leão', 'Gêmeos', 'Aquário'],
      compatibilidadeMedia: ['Áries', 'Leão', 'Gêmeos', 'Aquário'],
      compatibilidadeBaixa: ['Virgem', 'Peixes'],
      descricao: 'Sagitário é um signo de fogo regido por Júpiter, simbolizando expansão e aventura. Nativos de Sagitário são otimistas, independentes e amantes da liberdade. Buscam significado através de viagens, filosofia e exploração.'
    },
    {
      id: 'capricornio',
      nome: 'Capricórnio',
      simbolo: '♑',
      periodo: '22/12 - 19/01',
      elemento: 'terra',
      modalidade: 'cardinal',
      planetaRegente: 'Saturno',
      cor: 'Marrom',
      pedra: 'Granada',
      diaSemana: 'Sábado',
      personalidade: 'Responsável, disciplinado, autocontrole, bom gerente e prático.',
      pontosFortes: 'Responsabilidade, disciplina, autocontrole, gestão e praticidade.',
      pontosFracos: 'Sabe tudo, sem perdão, pessimista e baixa autoestima.',
      gostaDe: 'Família, tradição, música, status e coisas bem feitas.',
      naoGostaDe: 'Quase tudo, especialmente falha e não alcançar objetivos.',
      compatibilidadeAlta: ['Touro', 'Virgem', 'Escorpião', 'Peixes'],
      compatibilidadeMedia: ['Touro', 'Virgem', 'Escorpião', 'Peixes'],
      compatibilidadeBaixa: ['Áries', 'Câncer'],
      descricao: 'Capricórnio é um signo de terra ambicioso e disciplinado. Nativos de Capricórnio são responsáveis, práticos e focados em alcançar seus objetivos. Valorizam tradição, estrutura e trabalho duro.'
    },
    {
      id: 'aquario',
      nome: 'Aquário',
      simbolo: '♒',
      periodo: '20/01 - 18/02',
      elemento: 'ar',
      modalidade: 'fixo',
      planetaRegente: 'Urano',
      cor: 'Azul elétrico',
      pedra: 'Ametista',
      diaSemana: 'Sábado',
      personalidade: 'Progressista, original, independente, humanitário e lógico.',
      pontosFortes: 'Progressismo, originalidade, independência, humanitarismo e lógica.',
      pontosFracos: 'Emocionalmente distante, temperamento explosivo e comprometimento.',
      gostaDe: 'Divertir-se com amigos, ajudar humanidade, lutas intelectuais e ser original.',
      naoGostaDe: 'Limitações, promessas quebradas, solidão e situações chatas.',
      compatibilidadeAlta: ['Gêmeos', 'Libra', 'Áries', 'Sagitário'],
      compatibilidadeMedia: ['Gêmeos', 'Libra', 'Áries', 'Sagitário'],
      compatibilidadeBaixa: ['Touro', 'Escorpião'],
      descricao: 'Aquário é um signo de ar visionário e inovador. Nativos de Aquário são independentes, humanitários e pensam à frente de seu tempo. São originais, intelectuais e valorizam a liberdade individual e coletiva.'
    },
    {
      id: 'peixes',
      nome: 'Peixes',
      simbolo: '♓',
      periodo: '19/02 - 20/03',
      elemento: 'água',
      modalidade: 'mutável',
      planetaRegente: 'Netuno',
      cor: 'Verde-mar',
      pedra: 'Ametista',
      diaSemana: 'Quinta-feira',
      personalidade: 'Compassivo, artístico, intuitivo, gentil, sábio e musical.',
      pontosFortes: 'Compaixão, arte, intuição, gentileza, sabedoria e musicalidade.',
      pontosFracos: 'Medo, excesso de confiança, tristeza e desejo de escapar da realidade.',
      gostaDe: 'Estar sozinho, dormir, música, romance, mídia visual, nadar e temas espirituais.',
      naoGostaDe: 'Saber-tudo, ser criticado, passado voltando e crueldade de qualquer tipo.',
      compatibilidadeAlta: ['Câncer', 'Escorpião', 'Touro', 'Capricórnio'],
      compatibilidadeMedia: ['Câncer', 'Escorpião', 'Touro', 'Capricórnio'],
      compatibilidadeBaixa: ['Gêmeos', 'Sagitário'],
      descricao: 'Peixes é um signo de água sensível e espiritual. Nativos de Peixes são compassivos, intuitivos e artisticamente talentosos. São sonhadores, empáticos e possuem forte conexão com o mundo emocional e espiritual.'
    }
  ],

  planetas: [
    {
      nome: 'Sol',
      simbolo: '☉',
      regencia: ['Leão'],
      significado: 'Identidade, ego, vitalidade, propósito de vida, consciência',
      descricao: 'O Sol representa nossa essência central, identidade e propósito de vida. É a fonte de nossa vitalidade e criatividade.'
    },
    {
      nome: 'Lua',
      simbolo: '☽',
      regencia: ['Câncer'],
      significado: 'Emoções, instintos, subconsciente, hábitos, nutrição',
      descricao: 'A Lua governa nossas emoções, instintos e necessidades emocionais. Representa como nos sentimos seguros e nutridos.'
    },
    {
      nome: 'Mercúrio',
      simbolo: '☿',
      regencia: ['Gêmeos', 'Virgem'],
      significado: 'Comunicação, intelecto, pensamento, aprendizado, viagens curtas',
      descricao: 'Mercúrio rege a comunicação, o pensamento racional e a forma como processamos informações.'
    },
    {
      nome: 'Vênus',
      simbolo: '♀',
      regencia: ['Touro', 'Libra'],
      significado: 'Amor, beleza, valores, prazer, harmonia, dinheiro',
      descricao: 'Vênus representa como amamos, o que valorizamos e como buscamos prazer e harmonia.'
    },
    {
      nome: 'Marte',
      simbolo: '♂',
      regencia: ['Áries', 'Escorpião (tradicional)'],
      significado: 'Ação, desejo, energia, agressividade, coragem, sexualidade',
      descricao: 'Marte é o planeta da ação, representando nossa energia, drive e como perseguimos nossos desejos.'
    },
    {
      nome: 'Júpiter',
      simbolo: '♃',
      regencia: ['Sagitário', 'Peixes (tradicional)'],
      significado: 'Expansão, sorte, filosofia, crescimento, otimismo, abundância',
      descricao: 'Júpiter traz expansão, sorte e crescimento. Representa nossa busca por significado e verdade.'
    },
    {
      nome: 'Saturno',
      simbolo: '♄',
      regencia: ['Capricórnio', 'Aquário (tradicional)'],
      significado: 'Disciplina, responsabilidade, limites, estrutura, maturidade',
      descricao: 'Saturno ensina lições através de desafios. Representa disciplina, responsabilidade e estruturas.'
    },
    {
      nome: 'Urano',
      simbolo: '♅',
      regencia: ['Aquário'],
      significado: 'Inovação, rebeldia, mudança súbita, originalidade, libertação',
      descricao: 'Urano traz mudanças inesperadas e inovação. É o planeta da revolução e da liberdade.'
    },
    {
      nome: 'Netuno',
      simbolo: '♆',
      regencia: ['Peixes'],
      significado: 'Espiritualidade, sonhos, ilusão, compaixão, arte, mistério',
      descricao: 'Netuno governa o reino dos sonhos, espiritualidade e intuição. Representa compaixão e conexão divina.'
    },
    {
      nome: 'Plutão',
      simbolo: '♇',
      regencia: ['Escorpião'],
      significado: 'Transformação, poder, morte e renascimento, subconsciente profundo',
      descricao: 'Plutão representa transformação profunda, poder e regeneração. Governa processos de morte e renascimento.'
    }
  ],

  casas: [
    {
      numero: 1,
      nome: 'Casa da Identidade',
      signoNatural: 'Áries',
      significado: 'Eu, aparência, personalidade, primeira impressão, corpo físico',
      descricao: 'A Primeira Casa representa como nos apresentamos ao mundo, nossa aparência física e primeira impressão.'
    },
    {
      numero: 2,
      nome: 'Casa dos Valores',
      signoNatural: 'Touro',
      significado: 'Recursos materiais, valores pessoais, autoestima, finanças',
      descricao: 'A Segunda Casa governa nossos recursos materiais, valores pessoais e senso de autoestima.'
    },
    {
      numero: 3,
      nome: 'Casa da Comunicação',
      signoNatural: 'Gêmeos',
      significado: 'Comunicação, irmãos, vizinhos, estudos básicos, viagens curtas',
      descricao: 'A Terceira Casa rege a comunicação diária, relacionamentos com irmãos e aprendizado inicial.'
    },
    {
      numero: 4,
      nome: 'Casa do Lar',
      signoNatural: 'Câncer',
      significado: 'Lar, família, raízes, mãe, fundamento emocional, privacidade',
      descricao: 'A Quarta Casa representa nosso lar, família de origem e fundações emocionais.'
    },
    {
      numero: 5,
      nome: 'Casa da Criatividade',
      signoNatural: 'Leão',
      significado: 'Criatividade, romance, filhos, prazer, jogos, autoexpressão',
      descricao: 'A Quinta Casa governa criatividade, romance, filhos e formas de expressão pessoal.'
    },
    {
      numero: 6,
      nome: 'Casa do Trabalho',
      signoNatural: 'Virgem',
      significado: 'Trabalho diário, saúde, rotina, serviço, hábitos, animais de estimação',
      descricao: 'A Sexta Casa rege o trabalho cotidiano, saúde, rotinas e senso de serviço.'
    },
    {
      numero: 7,
      nome: 'Casa dos Relacionamentos',
      signoNatural: 'Libra',
      significado: 'Parcerias, casamento, contratos, inimigos declarados, projeção',
      descricao: 'A Sétima Casa representa parcerias, casamentos e como nos relacionamos com outros.'
    },
    {
      numero: 8,
      nome: 'Casa da Transformação',
      signoNatural: 'Escorpião',
      significado: 'Transformação, sexo, morte, recursos compartilhados, herança, oculto',
      descricao: 'A Oitava Casa governa transformação profunda, intimidade e recursos compartilhados.'
    },
    {
      numero: 9,
      nome: 'Casa da Expansão',
      signoNatural: 'Sagitário',
      significado: 'Filosofia, viagens longas, educação superior, leis, espiritualidade',
      descricao: 'A Nona Casa rege expansão mental, viagens, educação superior e busca por significado.'
    },
    {
      numero: 10,
      nome: 'Casa da Carreira',
      signoNatural: 'Capricórnio',
      significado: 'Carreira, reputação, status, autoridade, pai, legado público',
      descricao: 'A Décima Casa representa carreira, reputação pública e conquistas profissionais.'
    },
    {
      numero: 11,
      nome: 'Casa dos Sonhos',
      signoNatural: 'Aquário',
      significado: 'Amigos, grupos, esperanças, desejos, causas sociais, futuro',
      descricao: 'A Décima Primeira Casa governa amizades, grupos e nossas esperanças para o futuro.'
    },
    {
      numero: 12,
      nome: 'Casa do Inconsciente',
      signoNatural: 'Peixes',
      significado: 'Inconsciente, isolamento, karma, espiritualidade, segredos, limitações',
      descricao: 'A Décima Segunda Casa representa o inconsciente, isolamento e conexão espiritual.'
    }
  ],

  aspectos: [
    {
      nome: 'Conjunção',
      angulo: '0°',
      natureza: 'Neutro (depende dos planetas)',
      significado: 'Fusão, intensificação, união de energias',
      descricao: 'A conjunção ocorre quando dois planetas estão no mesmo grau. Intensifica as energias envolvidas.'
    },
    {
      nome: 'Sextil',
      angulo: '60°',
      natureza: 'Harmônico',
      significado: 'Oportunidade, facilidade, cooperação, talento natural',
      descricao: 'O sextil traz oportunidades fáceis e talentos naturais. Energias fluem harmoniosamente.'
    },
    {
      nome: 'Quadratura',
      angulo: '90°',
      natureza: 'Desafiador',
      significado: 'Tensão, conflito, desafio, crescimento através do esforço',
      descricao: 'A quadratura cria tensão que exige ação. Desafios levam ao crescimento e desenvolvimento.'
    },
    {
      nome: 'Trígono',
      angulo: '120°',
      natureza: 'Harmônico',
      significado: 'Fluidez, talento, facilidade, bênçãos naturais',
      descricao: 'O trígono é o aspecto mais harmonioso. Traz talentos naturais e fluxo fácil de energia.'
    },
    {
      nome: 'Oposição',
      angulo: '180°',
      natureza: 'Desafiador',
      significado: 'Polaridade, projeção, relacionamentos, equilíbrio necessário',
      descricao: 'A oposição cria polaridade que requer integração. Aprendemos através dos relacionamentos.'
    }
  ],

  horoscopoDiario: {
    data: new Date().toLocaleDateString('pt-BR'),
    signos: {
      aries: {
        amor: 'Hoje é um dia para tomar iniciativa no amor. Se estiver solteiro, não tenha medo de demonstrar interesse. Em relacionamentos, seja direto sobre seus sentimentos.',
        trabalho: 'Sua energia estará em alta. Use isso para começar novos projetos ou liderar equipes. Evite conflitos desnecessários com colegas.',
        saude: 'Atividade física será essencial para liberar energia acumulada. Esportes competitivos são favorecidos.',
        numeroSorte: 7,
        corSorte: 'Vermelho'
      },
      touro: {
        amor: 'Momento de estabilidade emocional. Demonstre afeto através de gestos concretos. Romance pede paciência e dedicação.',
        trabalho: 'Foco em tarefas práticas trará resultados. Sua persistência será recompensada. Evite gastos impulsivos.',
        saude: 'Cuide da alimentação e desfrute de prazeres simples. Massagens ou contato com a natureza renovam suas energias.',
        numeroSorte: 4,
        corSorte: 'Verde'
      },
      gemeos: {
        amor: 'Comunicação é a chave hoje. Conversas interessantes podem levar a conexões especiais. Mantenha a leveza nas relações.',
        trabalho: 'Ideias inovadoras surgem. Compartilhe-as com colegas. Multitarefa funciona, mas foque no essencial.',
        saude: 'Estimule mente e corpo. Caminhadas com companhia ou aulas em grupo são ideais.',
        numeroSorte: 5,
        corSorte: 'Amarelo'
      },
      cancer: {
        amor: 'Emoções à flor da pele. Permita-se sentir e compartilhar vulnerabilidades. Família e lar trazem conforto.',
        trabalho: 'Intuição guiando decisões. Ambiente acolhedor aumenta produtividade. Cuide de colegas como família.',
        saude: 'Descanso emocional é necessário. Banhos relaxantes e alimentos reconfortantes ajudam.',
        numeroSorte: 2,
        corSorte: 'Branco'
      },
      leao: {
        amor: 'Seu charme está irresistível. Momento perfeito para encontros românticos. Relacionamentos pedem generosidade.',
        trabalho: 'Sua criatividade brilha. Apresentações e liderança são favorecidas. Reconhecimento profissional possível.',
        saude: 'Atividades ao ar livre e exercícios que expressem criatividade elevam o humor.',
        numeroSorte: 1,
        corSorte: 'Dourado'
      },
      virgem: {
        amor: 'Atenção aos detalhes faz diferença. Pequenos gestos mostram cuidado. Análise excessiva pode atrapalhar.',
        trabalho: 'Organização e eficiência em alta. Revise detalhes importantes. Saúde no trabalho é prioridade.',
        saude: 'Rotina saudável traz benefícios. Alimentação balanceada e exercícios moderados são ideais.',
        numeroSorte: 6,
        corSorte: 'Bege'
      },
      libra: {
        amor: 'Harmonia nos relacionamentos. Diplomacia resolve conflitos. Parcerias são favorecidas hoje.',
        trabalho: 'Colaboração traz melhores resultados. Negociações e mediações funcionam bem. Estética no ambiente ajuda.',
        saude: 'Equilíbrio é fundamental. Yoga ou atividades em dupla promovem bem-estar.',
        numeroSorte: 6,
        corSorte: 'Rosa'
      },
      escorpiao: {
        amor: 'Intensidade emocional marca o dia. Conexões profundas são possíveis. Ciúmes devem ser controlados.',
        trabalho: 'Investigação e pesquisa rendem frutos. Segredos podem vir à tona. Transformações profissionais em vista.',
        saude: 'Processos de detox são favorecidos. Água e exercícios intensos liberam tensões.',
        numeroSorte: 8,
        corSorte: 'Preto'
      },
      sagitario: {
        amor: 'Aventura e liberdade no amor. Conheça pessoas de outras culturas. Relacionamentos precisam de espaço.',
        trabalho: 'Expansão de horizontes profissionais. Viagens ou estudos superiores beneficiam. Otimismo contagia equipe.',
        saude: 'Atividades ao ar livre e esportes adventureiros renovam energias. Explore novos caminhos.',
        numeroSorte: 9,
        corSorte: 'Roxo'
      },
      capricornio: {
        amor: 'Compromisso e seriedade nas relações. Demonstre amor através de ações práticas. Paciência com parceiros.',
        trabalho: 'Ambição e disciplina levam ao sucesso. Planejamento de longo prazo é favorecido. Reconhecimento de autoridades.',
        saude: 'Cuidado com ossos e articulações. Exercícios estruturados e postura correta são essenciais.',
        numeroSorte: 8,
        corSorte: 'Marrom'
      },
      aquario: {
        amor: 'Originalidade atrai. Relacionamentos não convencionais são possíveis. Amizade é base do amor hoje.',
        trabalho: 'Inovação e ideias revolucionárias. Trabalho em grupo e causas sociais ganham importância.',
        saude: 'Tecnologia e saúde se conectam. Novas abordagens de bem-estar chamam atenção.',
        numeroSorte: 11,
        corSorte: 'Azul elétrico'
      },
      peixes: {
        amor: 'Romantismo e sonho no ar. Conexões espirituais são possíveis. Comprometa-se sem perder a magia.',
        trabalho: 'Criatividade e intuição guiam. Artes e trabalhos humanitários são favorecidos. Cuidado com distrações.',
        saude: 'Conexão mente-corpo-espírito. Meditação, natação e música curam.',
        numeroSorte: 12,
        corSorte: 'Verde-mar'
      }
    }
  },

  blogPosts: [
    {
      id: 1,
      titulo: 'Como entender seu Mapa Astral pela primeira vez',
      resumo: 'Um guia completo para iniciantes que desejam compreender os fundamentos da astrologia natal e interpretar seu próprio mapa.',
      autor: 'Maria Celeste',
      data: '15/01/2025',
      categoria: 'Iniciantes',
      imagem: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?w=800&h=400&fit=crop',
      conteudo: 'O Mapa Astral é como uma fotografia do céu no momento exato do seu nascimento...'
    },
    {
      id: 2,
      titulo: 'Os 12 Signos e seus Elementos: Fogo, Terra, Ar e Água',
      resumo: 'Descubra como os quatro elementos moldam a personalidade de cada signo e influenciam suas características principais.',
      autor: 'João Estelar',
      data: '12/01/2025',
      categoria: 'Signos',
      imagem: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?w=800&h=400&fit=crop',
      conteudo: 'Cada signo pertence a um dos quatro elementos: Fogo, Terra, Ar ou Água...'
    },
    {
      id: 3,
      titulo: 'Mercúrio Retrógrado: Mitos e Verdades',
      resumo: 'Entenda o que realmente acontece durante o período de Mercúrio retrógrado e como lidar com seus efeitos.',
      autor: 'Ana Lunar',
      data: '10/01/2025',
      categoria: 'Planetas',
      imagem: 'https://images.unsplash.com/photo-1506318164473-2dfdcaede02b?w=800&h=400&fit=crop',
      conteudo: 'Mercúrio retrógrado é um dos fenômenos mais comentados na astrologia...'
    },
    {
      id: 4,
      titulo: 'Compatibilidade Amorosa: Além do Sol',
      resumo: 'Por que olhar apenas o signo solar não é suficiente para analisar a compatibilidade entre duas pessoas.',
      autor: 'Carlos Venusiano',
      data: '08/01/2025',
      categoria: 'Relacionamentos',
      imagem: 'https://images.unsplash.com/photo-1518621736915-f3b1c41bfd00?w=800&h=400&fit=crop',
      conteudo: 'Acompatibilidade astrológica vai muito além dos signos solares...'
    },
    {
      id: 5,
      titulo: 'As Casas Astrológicas e suas Influências na Vida Diária',
      resumo: 'Explore como as 12 casas astrológicas representam diferentes áreas da sua vida e experiências.',
      autor: 'Maria Celeste',
      data: '05/01/2025',
      categoria: 'Casas',
      imagem: 'https://images.unsplash.com/photo-1532968961962-8a0cb3a2d4f5?w=800&h=400&fit=crop',
      conteudo: 'As casas astrológicas dividem o mapa em 12 setores, cada um representando uma área específica...'
    },
    {
      id: 6,
      titulo: 'Astrologia e Autoconhecimento: Uma Jornada Interior',
      resumo: 'Como a astrologia pode ser uma ferramenta poderosa para o desenvolvimento pessoal e compreensão de si mesmo.',
      autor: 'Pedro Saturnino',
      data: '03/01/2025',
      categoria: 'Autoconhecimento',
      imagem: 'https://images.unsplash.com/photo-1499209974431-9dddcece7f88?w=800&h=400&fit=crop',
      conteudo: 'A astrologia é muito mais do que previsões; é uma ferramenta de autoconhecimento...'
    }
  ],

  depoimentos: [
    {
      id: 1,
      nome: 'Fernanda Oliveira',
      signo: 'Leão',
      texto: 'A consulta de mapa astral mudou minha perspectiva de vida. Entendi meus padrões e agora consigo fazer escolhas mais alinhadas com quem sou.',
      avaliacao: 5,
      foto: 'https://randomuser.me/api/portraits/women/1.jpg'
    },
    {
      id: 2,
      nome: 'Ricardo Santos',
      signo: 'Capricórnio',
      texto: 'Profissionalismo e conhecimento impressionantes. A análise de compatibilidade com meu parceiro foi extremamente precisa e útil.',
      avaliacao: 5,
      foto: 'https://randomuser.me/api/portraits/men/2.jpg'
    },
    {
      id: 3,
      nome: 'Juliana Costa',
      signo: 'Peixes',
      texto: 'As previsões do horóscopo diário são surpreendentemente acertadas. Começo meu dia lendo e me sinto mais preparada para os desafios.',
      avaliacao: 5,
      foto: 'https://randomuser.me/api/portraits/women/3.jpg'
    },
    {
      id: 4,
      nome: 'André Pereira',
      signo: 'Aquário',
      texto: 'Conteúdo de qualidade e explicações claras. Mesmo sendo cético inicialmente, fiquei fascinado com a precisão das análises.',
      avaliacao: 5,
      foto: 'https://randomuser.me/api/portraits/men/4.jpg'
    }
  ],

  faq: [
    {
      pergunta: 'O que é um Mapa Astral?',
      resposta: 'O Mapa Astral é uma representação gráfica da posição dos planetas, Sol e Lua no momento exato do seu nascimento. Ele revela características de personalidade, potenciais, desafios e tendências ao longo da vida.'
    },
    {
      pergunta: 'Preciso saber a hora exata do nascimento?',
      resposta: 'Sim, para um mapa astral preciso é necessário saber a hora exata do nascimento. A hora determina o Ascendente e a divisão das Casas Astrológicas, que são fundamentais para uma interpretação completa.'
    },
    {
      pergunta: 'Astrologia é ciência?',
      resposta: 'A astrologia é considerada uma pseudociência pela comunidade científica tradicional. No entanto, é uma ferramenta milenar de autoconhecimento e orientação que muitas pessoas encontram valor e precisão.'
    },
    {
      pergunta: 'Com que frequência devo consultar meu horóscopo?',
      resposta: 'Não há uma regra definida. Algumas pessoas gostam de ler diariamente, outras semanalmente ou mensalmente. O importante é usar como guia reflexivo, não como decisão absoluta.'
    },
    {
      pergunta: 'Signos opostos são incompatíveis?',
      resposta: 'Não necessariamente. Signos opostos podem ter uma atração poderosa e se complementar. A oposição no zodíaco representa polaridades que, quando integradas, criam equilíbrio e crescimento mútuo.'
    },
    {
      pergunta: 'O que significa ter vários planetas em um mesmo signo?',
      resposta: 'Isso se chama "stellium" e indica uma concentração de energia naquele signo. As características desse signo serão muito pronunciadas em sua personalidade e nas áreas da vida relacionadas às casas onde ocorre.'
    }
  ],

  elementos: {
    fogo: {
      nomes: ['Áries', 'Leão', 'Sagitário'],
      caracteristicas: 'Energia, paixão, entusiasmo, ação, criatividade, liderança',
      cores: ['Vermelho', 'Laranja', 'Dourado'],
      estacao: 'Primavera (Áries), Verão (Leão), Outono (Sagitário)'
    },
    terra: {
      nomes: ['Touro', 'Virgem', 'Capricórnio'],
      caracteristicas: 'Praticidade, estabilidade, materialidade, paciência, confiabilidade',
      cores: ['Verde', 'Marrom', 'Bege'],
      estacao: 'Primavera (Touro), Verão (Virgem), Outono (Capricórnio)'
    },
    ar: {
      nomes: ['Gêmeos', 'Libra', 'Aquário'],
      caracteristicas: 'Intelecto, comunicação, sociabilidade, objetividade, inovação',
      cores: ['Amarelo', 'Rosa', 'Azul'],
      estacao: 'Primavera (Gêmeos), Verão (Libra), Outono (Aquário)'
    },
    agua: {
      nomes: ['Câncer', 'Escorpião', 'Peixes'],
      caracteristicas: 'Emoção, intuição, sensibilidade, profundidade, empatia',
      cores: ['Branco', 'Preto', 'Verde-mar'],
      estacao: 'Primavera (Câncer), Verão (Escorpião), Outono (Peixes)'
    }
  },

  modalidades: {
    cardinal: {
      nomes: ['Áries', 'Câncer', 'Libra', 'Capricórnio'],
      caracteristicas: 'Iniciativa, liderança, ação, começo de estações, impulso'
    },
    fixo: {
      nomes: ['Touro', 'Leão', 'Escorpião', 'Aquário'],
      caracteristicas: 'Estabilidade, persistência, determinação, meio das estações, manutenção'
    },
    mutavel: {
      nomes: ['Gêmeos', 'Virgem', 'Sagitário', 'Peixes'],
      caracteristicas: 'Adaptabilidade, flexibilidade, mudança, fim das estações, transição'
    }
  }
};

// Funções utilitárias para acessar dados
function getSignoById(id) {
  return astroData.signos.find(s => s.id === id);
}

function getSignosByElemento(elemento) {
  return astroData.signos.filter(s => s.elemento === elemento);
}

function getPlanetaByNome(nome) {
  return astroData.planetas.find(p => p.nome.toLowerCase() === nome.toLowerCase());
}

function getCasaByNumero(numero) {
  return astroData.casas.find(c => c.numero === numero);
}

function getAspectoByNome(nome) {
  return astroData.aspectos.find(a => a.nome.toLowerCase() === nome.toLowerCase());
}

function calcularCompatibilidade(signo1, signo2) {
  const s1 = getSignoById(signo1);
  const s2 = getSignoById(signo2);
  
  if (!s1 || !s2) return null;
  
  // Lógica simplificada de compatibilidade
  let score = 50; // Base
  
  // Mesmo elemento = alta compatibilidade
  if (s1.elemento === s2.elemento) {
    score += 30;
  }
  
  // Elementos complementares
  const complementares = {
    'fogo': ['ar'],
    'terra': ['água'],
    'ar': ['fogo'],
    'água': ['terra']
  };
  
  if (complementares[s1.elemento]?.includes(s2.elemento)) {
    score += 20;
  }
  
  // Modalidades iguais podem criar tensão
  if (s1.modalidade === s2.modalidade && s1.elemento !== s2.elemento) {
    score -= 10;
  }
  
  // Checagem de compatibilidade específica
  if (s1.compatibilidadeAlta?.includes(s2.nome)) {
    score += 15;
  } else if (s1.compatibilidadeBaixa?.includes(s2.nome)) {
    score -= 15;
  }
  
  // Normalizar para 0-100
  return Math.max(0, Math.min(100, score));
}

// Exportar dados (para uso em módulos ES6 se necessário)
if (typeof module !== 'undefined' && module.exports) {
  module.exports = astroData;
}
