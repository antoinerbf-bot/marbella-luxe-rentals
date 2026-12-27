// Routes explicites, sans dépendance supplémentaire.
export const services = {
  'property-management': { path: '/services/gestion-propriete', title: 'Gestion de propriété à Marbella et Mijas', description: 'Intendance, suivi et coordination des prestataires de villas sur la Costa del Sol.' },
  'concierge-services': { path: '/services/conciergerie-privee', title: 'Conciergerie privée à Marbella et Mijas', description: 'Services de conciergerie privée et accompagnement personnalisé sur la Costa del Sol.' },
  'rental-management': { path: '/services/location-saisonniere', title: 'Gestion de location saisonnière à Marbella et Mijas', description: 'Accompagnement des propriétaires et gestion des séjours sur la Costa del Sol.' },
  'chef-a-domicile': { path: '/services/chef-a-domicile', title: 'Chef à domicile sur la Costa del Sol', description: 'Découvrez le service de chef à domicile de Solveig’s Prestige Services.' },
} as const;
export type ServiceId = keyof typeof services;
export type Route = { kind:'home' } | { kind:'morocco' } | { kind:'service'; id:ServiceId };
export const routeForService = (id:string): Route => Object.prototype.hasOwnProperty.call(services,id) ? {kind:'service',id:id as ServiceId} : {kind:'home'};
export function resolveRoute(pathname:string):Route {
 const path = pathname.replace(/\/+$/, '') || '/';
 if(path === '/maroc') return {kind:'morocco'};
 for(const id of Object.keys(services) as ServiceId[]) if(services[id].path === path) return {kind:'service',id};
 return {kind:'home'};
}
export function routePath(route:Route):string {
 if(route.kind==='morocco') return '/maroc';
 if(route.kind==='service') return services[route.id].path;
 return '/';
}
export function pageMeta(route:Route) {
 if(route.kind==='service') return services[route.id];
 if(route.kind==='morocco') return {title:'Univers Marocain · Solveig’s Prestige Services',description:'Découvrez l’univers marocain de Solveig’s Prestige Services.',path:'/maroc'};
 return {title:'Conciergerie de prestige à Marbella et Mijas',description:'Une présence locale discrète pour des propriétés exceptionnelles sur la Costa del Sol. Conciergerie privée, gestion de propriété et services sur mesure.',path:'/'};
}
