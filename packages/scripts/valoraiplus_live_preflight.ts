import {checkLiveConfig} from '../core/valoraiplus_live_config.ts';
const config=checkLiveConfig();
console.log(JSON.stringify({mode:'CONFIGURATION_ONLY_NO_NETWORK',...config},null,2));
if(!config.ready)process.exitCode=1;
