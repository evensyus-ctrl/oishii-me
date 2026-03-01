import { MBTIResultData } from '../types/mbti';
import { enfjData } from './enfj';
import { enfpData } from './enfp';
import { entjData } from './entj';
import { entpData } from './entp';
import { esfjData } from './esfj';
import { esfpData } from './esfp';
import { estjData } from './estj';
import { estpData } from './estp';
import { infjData } from './infj';
import { infpData } from './infp';
import { intjData } from './intj';
import { intpData } from './intp';
import { isfjData } from './isfj';
import { isfpData } from './isfp';
import { istjData } from './istj';
import { istpData } from './istp';

export const mbtiDataMap: Record<string, MBTIResultData> = {
  'ENFJ': enfjData,
  'ENFP': enfpData,
  'ENTJ': entjData,
  'ENTP': entpData,
  'ESFJ': esfjData,
  'ESFP': esfpData,
  'ESTJ': estjData,
  'ESTP': estpData,
  'INFJ': infjData,
  'INFP': infpData,
  'INTJ': intjData,
  'INTP': intpData,
  'ISFJ': isfjData,
  'ISFP': isfpData,
  'ISTJ': istjData,
  'ISTP': istpData,
};
