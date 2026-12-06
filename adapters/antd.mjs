import { appearance, getSystem, getTheme } from '../dist/appearance.mjs';
/** Ant Design v5 adapter. Pass the consuming application's antd.theme object. */
export function antDesignConfig({systemId,mode='light',antdTheme,compact=false}) {
 getSystem(systemId);
 const t=getTheme(mode),b=appearance.brand,k=appearance.tokens;
 const algorithm=mode==='dark'?antdTheme.darkAlgorithm:antdTheme.defaultAlgorithm;
 return {algorithm:compact?[algorithm,antdTheme.compactAlgorithm]:algorithm,token:{
   colorPrimary:b.primary,colorTextLightSolid:b.onPrimary,colorText:t.text,colorTextSecondary:t.muted,
   colorBgBase:t.canvas,colorBgContainer:t.surface,colorBgElevated:t.raised,colorBorder:t.controlLine,colorBorderSecondary:t.line,
   colorSuccess:t.status.success,colorWarning:t.status.warning,colorError:t.status.danger,colorInfo:t.status.info,
   colorLink:mode==='dark'?b.focusOnDark:b.primary,colorPrimaryText:mode==='dark'?b.focusOnDark:b.primary,
   colorPrimaryTextHover:mode==='dark'?b.focusOnDark:b.primary,colorPrimaryTextActive:mode==='dark'?b.focusOnDark:b.primary,
   colorPrimaryHover:b.primary,colorPrimaryActive:b.primary,controlOutline:t.focus,colorPrimaryBg:t.selection,
   borderRadius:parseInt(k.radiusSmall,10),controlHeight:parseInt(k.targetSize,10),fontFamily:k.fontUi,
   motionDurationFast:k.motionFast,motionDurationMid:k.motionNormal,motionDurationSlow:k.motionSlow
 },components:{Layout:{headerBg:b.primary,bodyBg:t.canvas,siderBg:t.surface},Card:{headerBg:t.surface},Menu:{itemSelectedBg:t.selection,itemSelectedColor:t.text},Button:{primaryColor:b.onPrimary}},
 // Use the companion through scoped CSS or getSystem; it is not a semantic status color.
 };
}
