export async function resolve(specifier, context, nextResolve) {
  console.log('[less-loader] resolving', specifier);
  const { parentURL = null } = context;

  if (specifier.endsWith('.less')) {
    return {
      url: parentURL ?
        new URL(specifier, parentURL).href :
        new URL(specifier).href,
      shortCircuit: true,
      format: 'less-raw',
    };
  }
  return nextResolve(specifier, context);
}

export async function load(url, context, nextLoad) {
  console.log('[less-loader] loading', url, context.format);
  if (url.endsWith('.less')) {
    // shim of actual transformation
    const css = 'module.exports = { container: "container--foo123" };';
    return {
      format: 'commonjs',
      source: css,
      shortCircuit: true,
    };
  }
  return nextLoad(url, context);
}
