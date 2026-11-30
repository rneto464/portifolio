import { Music, ShoppingBag, Users, Stethoscope } from 'lucide-react';

export const projects = [
    {
        id: 'player-v2',
        title: 'PlayerV2',
        subtitle: 'AI Music Discovery',
        description: 'Uma evolução robusta de um player de música, focada em conectar o visual ao sonoro.',
        icon: Music,
        color: 'from-purple-500 to-pink-500',
        tech: ['Python', 'Flask', 'Google Vision API', 'Gemini API', 'Spotify API'],
        liveLink: 'https://www.linkedin.com/feed/update/urn:li:activity:7343314131363475458/',
        sourceLink: 'https://github.com/rneto464/PlayerV2-',
        features: [
            'Recomendação Inteligente via Gemini',
            'Análise de atmosfera de imagens',
            'Suporte nativo ao Spotify e YouTube'
        ]
    },
    {
        id: 'loja-v7',
        title: 'LojaV7',
        subtitle: 'Gestão Inteligente',
        description: 'Sistema completo de gestão que resolve a complexidade financeira de assistências técnicas.',
        icon: ShoppingBag,
        color: 'from-blue-500 to-cyan-500',
        tech: ['Python', 'FastAPI', 'Supabase', 'Tailwind CSS'],
        liveLink: 'https://www.linkedin.com/feed/update/urn:li:activity:7403806163609444352/',
        sourceLink: 'https://github.com/rneto464/Lojav7',
        features: [
            'Cálculo de margens de lucro',
            'Rastreabilidade de peças',
            'Dashboards em tempo real'
        ]
    },
    {
        id: 'saas-filas',
        title: 'SaaS Gestão de Filas',
        subtitle: 'Multi-tenant Platform',
        description: 'Plataforma SaaS projetada para escalar. Atende múltiplos estabelecimentos simultaneamente.',
        icon: Users,
        color: 'from-green-500 to-emerald-500',
        tech: ['Python', 'Multi-tenant', 'Mobile Integration'],
        liveLink: 'https://www.linkedin.com/feed/update/urn:li:activity:7414286326071541760/',
        sourceLink: 'https://github.com/rneto464/password-calling-friend',
        features: [
            'Personalização White-label',
            'Fluxos distintos (Quiosque/Mobile)',
            'Escalabilidade horizontal'
        ]
    },
    {
        id: 'clinicops',
        title: 'ClinicOps',
        subtitle: 'Gestão Operacional para Clínicas',
        description: 'Plataforma SaaS multi-tenant de gestão operacional para clínicas.',
        icon: Stethoscope,
        color: 'from-teal-500 to-cyan-500',
        tech: ['React', 'Vite', 'Supabase', 'Tailwind CSS', 'shadcn/ui', 'React Router'],
        liveLink: null,
        sourceLink: 'https://github.com/rneto464/clinicops',
        features: [
            'Arquitetura multi-tenant (uma base para várias clínicas)',
            'Backend e banco de dados com Supabase',
            'Interface com shadcn/ui e Tailwind CSS'
        ]
    }
];
