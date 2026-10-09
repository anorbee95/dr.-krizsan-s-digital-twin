import type { AreaId } from "@/i18n/hu";
import SzerzodesekIcon from "../../assets/svg/szerzodesek.svg";
import IngatlanIcon from "../../assets/svg/ingatlan.svg";
import GazdasagiIcon from "../../assets/svg/gazdasagi.svg";
import BiztositasIcon from "../../assets/svg/biztositas.svg";
import KozlekedesIcon from "../../assets/svg/kozlekedes.svg";
import MunkaIcon from "../../assets/svg/munka.svg";
import PerkepviseletIcon from "../../assets/svg/perkepviselet.svg";
import KoveteleskezelesIcon from "../../assets/svg/koveteleskezeles.svg";
import KarteritesIcon from "../../assets/svg/karterites.svg";

export const AREA_ICONS: Record<AreaId, string> = {
  "szerzodesek-joga": SzerzodesekIcon,
  ingatlanjog: IngatlanIcon,
  "biztositasi-jog": BiztositasIcon,
  "kozlekedesi-jog": KozlekedesIcon,
  "gazdasagi-es-tarsasagi-jog": GazdasagiIcon,
  munkajog: MunkaIcon,
  perkepviselet: PerkepviseletIcon,
  koveteleskezeles: KoveteleskezelesIcon,
  karterites: KarteritesIcon,
};
