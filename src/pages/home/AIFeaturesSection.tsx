import { motion } from 'framer-motion';
import { Bot, Search, FileText, Sparkles, ArrowRight } from 'lucide-react';
import { Section } from '../../components/layout/Section';
import { Container } from '../../components/layout/Container';
import { Badge } from '../../components/ui/Badge';
import { staggerContainer, staggerItem } from '../../animations/variants';
import { useUIStore } from '../../store';

const features = [
  {
    id: 'chatbot',
    icon: Bot,
    title: 'AI Chatbot',
    description: 'Provide instant, intelligent responses to user queries with our advanced conversational agent trained on your enterprise data.',
    color: 'from-blue-500 to-cyan-400',
    delay: 0,
  },
  {
    id: 'search',
    icon: Search,
    title: 'AI Search',
    description: 'Experience semantic search that understands intent. Instantly surface relevant information across your entire knowledge base.',
    color: 'from-purple-500 to-pink-500',
    delay: 0.2,
  },
  {
    id: 'proposal',
    icon: FileText,
    title: 'AI Proposal Generator',
    description: 'Automate complex proposal creation. Generate highly personalized, winning proposals in seconds using generative AI.',
    color: 'from-accent-500 to-orange-400',
    delay: 0.4,
  },
];

export function AIFeaturesSection() {
  const { setChatbotOpen, setSearchOpen, setProposalOpen } = useUIStore();

  const handleActionClick = (id: string) => {
    if (id === 'chatbot') setChatbotOpen(true);
    if (id === 'search') setSearchOpen(true);
    if (id === 'proposal') setProposalOpen(true);
  };

  return (
    <Section className="relative overflow-hidden bg-slate-50 dark:bg-secondary-950">
      {/* Background Decorative Elements */}
      <div className="absolute top-0 left-1/4 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary-500/20 blur-[120px] dark:bg-primary-600/20" />
      <div className="absolute bottom-0 right-1/4 h-96 w-96 translate-x-1/2 translate-y-1/2 rounded-full bg-purple-500/20 blur-[120px] dark:bg-purple-600/20" />
      
      {/* Subtle Grid Pattern */}
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiMzYjgyZjYiIGZpbGwtb3BhY2l0eT0iMC4wMyI+PGNpcmNsZSBjeD0iMyIgY3k9IjMiIHI9IjIiLz48L2c+PC9nPjwvc3ZnPg==')] opacity-30 dark:opacity-20" />

      <Container className="relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 rounded-full bg-primary-100/50 dark:bg-primary-900/30 px-4 py-1.5 text-sm font-medium text-primary-700 dark:text-primary-300 mb-6 border border-primary-200 dark:border-primary-800/50 backdrop-blur-md"
          >
            <Sparkles className="h-4 w-4" />
            Next-Generation Capabilities
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl font-extrabold tracking-tight text-secondary-900 dark:text-white md:text-5xl"
          >
            Intelligent <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-600 to-accent-600">AI Features</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-4 text-xl text-secondary-600 dark:text-secondary-400"
          >
            Empower your team with cutting-edge AI tools seamlessly integrated into your workflow. Experience unparalleled productivity and intelligence.
          </motion.p>
        </div>

        <motion.div 
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid gap-8 lg:grid-cols-3"
        >
          {features.map((feature, idx) => (
            <motion.div
              key={feature.id}
              variants={staggerItem}
              custom={idx}
            >
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ 
                  duration: 4, 
                  repeat: Infinity, 
                  ease: "easeInOut",
                  delay: feature.delay 
                }}
                className="h-full"
              >
                <div className="group relative h-full rounded-3xl bg-white/40 dark:bg-secondary-900/40 p-1 backdrop-blur-xl transition-all duration-500 hover:scale-[1.02] hover:shadow-[0_20px_40px_-15px_rgba(0,0,0,0.1)] dark:hover:shadow-[0_20px_40px_-15px_rgba(0,0,0,0.5)]">
                  {/* Animated Gradient Border */}
                  <div className={`absolute inset-0 rounded-3xl bg-gradient-to-br ${feature.color} opacity-0 transition-opacity duration-500 group-hover:opacity-20`} />
                  <div className="absolute inset-0 rounded-3xl ring-1 ring-inset ring-secondary-200/50 dark:ring-secondary-800/50 group-hover:ring-secondary-300 dark:group-hover:ring-secondary-700 transition-all duration-500" />
                  
                  <div className="relative flex h-full flex-col justify-between rounded-[22px] bg-white/60 dark:bg-secondary-900/60 p-8 shadow-sm ring-1 ring-white/50 dark:ring-white/5">
                    <div>
                      <div className="flex items-start justify-between mb-8">
                        <div className={`flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${feature.color} shadow-lg group-hover:animate-pulse`}>
                          <feature.icon className="h-7 w-7 text-white" />
                        </div>
                        <Badge variant="secondary" className="bg-white/50 dark:bg-black/20 backdrop-blur-md border border-white/20">
                          AI Powered
                        </Badge>
                      </div>
                      <h3 className="mb-4 text-2xl font-bold text-secondary-900 dark:text-white transition-colors">
                        {feature.title}
                      </h3>
                      <p className="text-secondary-600 dark:text-secondary-400 leading-relaxed">
                        {feature.description}
                      </p>
                    </div>
                    
                    <div className="mt-8">
                      <button 
                        onClick={() => handleActionClick(feature.id)}
                        className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-secondary-100 dark:bg-secondary-800 px-4 py-3 text-sm font-semibold text-secondary-900 dark:text-white transition-all duration-300 group-hover:bg-primary-600 group-hover:text-white group-hover:shadow-md"
                      >
                        Try {feature.title.split(' ')[1]}
                        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </motion.div>
      </Container>
    </Section>
  );
}
