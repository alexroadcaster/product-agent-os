import {skillTrial} from '../../apps/local-service/src/execution-recipes/quality-trial.mts';
const result=skillTrial(process.argv[2],process.argv[3],()=>[]);
process.stdout.write(JSON.stringify(result));
