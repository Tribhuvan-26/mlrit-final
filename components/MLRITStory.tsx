import { getPageData } from '@/lib/content/page-data';
import { MLRIT_STORY } from '@/lib/content/pages/about-data';
import MLRITStoryView from './MLRITStoryView';

export default async function MLRITStory() {
  return <MLRITStoryView {...await getPageData('admissions/mlrit-story', MLRIT_STORY)} />;
}
