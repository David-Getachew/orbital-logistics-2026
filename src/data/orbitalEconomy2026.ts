export interface OrbitalOperator {
  id: string;
  operator: string;
  satsDeployed: number;
  targetSats: number;
  market: string;
  investmentBillion: number;
  status: string;
  orbitRing: 'LEO';
  angleDeg: number;
  launchesPerMonth: number;
  costPerSatMillion: number;
}

export interface DeploymentPoint {
  period: string;
  starlink: number;
  kuiper: number;
  clearspace: number;
}

export const orbitalEconomy2026: OrbitalOperator[] = [
  {
    id: 'starlink',
    operator: 'SpaceX Starlink',
    satsDeployed: 7200,
    targetSats: 12000,
    market: 'Direct-to-Device / Broadband',
    investmentBillion: 10.5,
    status: 'v3 Operational',
    orbitRing: 'LEO',
    angleDeg: -60,
    launchesPerMonth: 42,
    costPerSatMillion: 1.46,
  },
  {
    id: 'kuiper',
    operator: 'Amazon Kuiper',
    satsDeployed: 850,
    targetSats: 3236,
    market: 'Enterprise Broadband',
    investmentBillion: 10.0,
    status: 'Scaling Deployment',
    orbitRing: 'LEO',
    angleDeg: 60,
    launchesPerMonth: 18,
    costPerSatMillion: 3.09,
  },
  {
    id: 'clearspace',
    operator: 'ClearSpace / ISAM',
    satsDeployed: 12,
    targetSats: 50,
    market: 'Active Debris Removal / Servicing',
    investmentBillion: 1.2,
    status: 'Commercial Capture Validated',
    orbitRing: 'LEO',
    angleDeg: 180,
    launchesPerMonth: 2,
    costPerSatMillion: 24.0,
  },
];

export const deploymentTrajectory: DeploymentPoint[] = [
  { period: 'Q1 24', starlink: 5800, kuiper: 0, clearspace: 0 },
  { period: 'Q2 24', starlink: 6100, kuiper: 120, clearspace: 0 },
  { period: 'Q3 24', starlink: 6400, kuiper: 280, clearspace: 2 },
  { period: 'Q4 24', starlink: 6700, kuiper: 450, clearspace: 4 },
  { period: 'Q1 25', starlink: 6900, kuiper: 580, clearspace: 6 },
  { period: 'Q2 25', starlink: 7050, kuiper: 680, clearspace: 8 },
  { period: 'Q3 25', starlink: 7120, kuiper: 760, clearspace: 10 },
  { period: 'Q4 25', starlink: 7160, kuiper: 810, clearspace: 11 },
  { period: 'Q1 26', starlink: 7200, kuiper: 850, clearspace: 12 },
];

export const marketSegments = [
  { id: 'broadband', label: 'Broadband', share: 68, color: '#d97706' },
  { id: 'enterprise', label: 'Enterprise', share: 24, color: '#f59e0b' },
  { id: 'isam', label: 'ISAM / Servicing', share: 8, color: '#fbbf24' },
];

export function deploymentPct(operator: OrbitalOperator): number {
  return Math.round((operator.satsDeployed / operator.targetSats) * 100);
}

export function monthsToTarget(operator: OrbitalOperator, launchesPerMonth?: number): number {
  const rate = launchesPerMonth ?? operator.launchesPerMonth;
  const remaining = operator.targetSats - operator.satsDeployed;
  const satsPerLaunch = operator.id === 'clearspace' ? 1 : operator.id === 'kuiper' ? 2 : 23;
  if (rate <= 0) return Infinity;
  return Math.ceil(remaining / (rate * satsPerLaunch));
}

export function shortName(operator: OrbitalOperator): string {
  if (operator.id === 'starlink') return 'Starlink';
  if (operator.id === 'kuiper') return 'Kuiper';
  return 'ClearSpace';
}

export const totalDeployed = orbitalEconomy2026.reduce(
  (sum, op) => sum + op.satsDeployed,
  0,
);

export const totalTarget = orbitalEconomy2026.reduce(
  (sum, op) => sum + op.targetSats,
  0,
);

export const totalInvestment = orbitalEconomy2026.reduce(
  (sum, op) => sum + op.investmentBillion,
  0,
);

export const activeOperators = orbitalEconomy2026.length;

export const CX = 260;
export const CY = 260;
export const LEO_RADIUS = 180;

export function nodePosition(angleDeg: number): { x: number; y: number } {
  const rad = (angleDeg * Math.PI) / 180;
  return {
    x: CX + LEO_RADIUS * Math.cos(rad),
    y: CY + LEO_RADIUS * Math.sin(rad),
  };
}
