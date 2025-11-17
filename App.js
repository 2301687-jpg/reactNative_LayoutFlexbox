import React, { useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View, ScrollView, TextInput } from 'react-native';

/* -------------------- GENERIC FLEX PREVIEW LAYOUT -------------------- */
const PreviewLayout = ({ label, children, values, selectedValue, setSelectedValue }) => (
  <View style={{ padding: 10 }}>
    {label && <Text style={styles.label}>{label}</Text>}
    {values && values.length > 0 && (
      <View style={styles.row}>
        {values.map(value => (
          <TouchableOpacity
            key={value}
            onPress={() => setSelectedValue(value)}
            style={[styles.button, selectedValue === value && styles.selected]}>
            <Text style={[styles.buttonLabel, selectedValue === value && styles.selectedLabel]}>
              {value}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    )}
    <View style={styles.container}>{children}</View>
  </View>
);

/* -------------------- STATIC FLEX EXAMPLE -------------------- */
const Flex = () => (
  <View style={styles.exampleBlock}>
    <Text style={styles.exampleTitle}>Flex Example</Text>
    <View style={[styles.flexExampleContainer, { flexDirection: 'column' }]}>
      <View style={{ flex: 1, backgroundColor: 'red' }} />
      <View style={{ flex: 2, backgroundColor: 'darkorange' }} />
      <View style={{ flex: 3, backgroundColor: 'green' }} />
    </View>
  </View>
);

/* -------------------- FLEX DIRECTION -------------------- */
const FlexDirectionBasics = () => {
  const [flexDirection, setFlexDirection] = useState('column');
  return (
    <PreviewLayout
      label="Flex Direction"
      values={['column', 'row', 'column-reverse', 'row-reverse']}
      selectedValue={flexDirection}
      setSelectedValue={setFlexDirection}>
      <View style={[styles.box, { backgroundColor: 'powderblue' }]} />
      <View style={[styles.box, { backgroundColor: 'skyblue' }]} />
      <View style={[styles.box, { backgroundColor: 'steelblue' }]} />
    </PreviewLayout>
  );
};

/* -------------------- DIRECTION LAYOUT -------------------- */
const DirectionLayout = () => {
  const [direction, setDirection] = useState('ltr');
  return (
    <PreviewLayout
      label="Direction"
      values={['ltr', 'rtl']}
      selectedValue={direction}
      setSelectedValue={setDirection}>
      <View style={[styles.box, { backgroundColor: 'powderblue' }]} />
      <View style={[styles.box, { backgroundColor: 'skyblue' }]} />
      <View style={[styles.box, { backgroundColor: 'steelblue' }]} />
    </PreviewLayout>
  );
};

/* -------------------- JUSTIFY CONTENT -------------------- */
const JustifyContentBasics = () => {
  const [justifyContent, setJustifyContent] = useState('flex-start');
  return (
    <PreviewLayout
      label="Justify Content"
      values={['flex-start','flex-end','center','space-between','space-around','space-evenly']}
      selectedValue={justifyContent}
      setSelectedValue={setJustifyContent}>
      <View style={[styles.box, { backgroundColor: 'powderblue' }]} />
      <View style={[styles.box, { backgroundColor: 'skyblue' }]} />
      <View style={[styles.box, { backgroundColor: 'steelblue' }]} />
    </PreviewLayout>
  );
};

/* -------------------- ALIGN ITEMS -------------------- */
const AlignItemsLayout = () => {
  const [alignItems, setAlignItems] = useState('stretch');
  return (
    <PreviewLayout
      label="Align Items"
      values={['stretch', 'flex-start', 'flex-end', 'center', 'baseline']}
      selectedValue={alignItems}
      setSelectedValue={setAlignItems}>
      <View style={[styles.box, { backgroundColor: 'powderblue' }]} />
      <View style={[styles.box, { backgroundColor: 'skyblue' }]} />
      <View style={[styles.box, { width: 70, backgroundColor: 'steelblue' }]} />
    </PreviewLayout>
  );
};

/* -------------------- ALIGN SELF -------------------- */
const AlignSelfLayout = () => {
  const [alignSelf, setAlignSelf] = useState('stretch');
  return (
    <PreviewLayout
      label="Align Self"
      values={['stretch', 'flex-start', 'flex-end', 'center', 'baseline']}
      selectedValue={alignSelf}
      setSelectedValue={setAlignSelf}>
      <View style={[styles.box, { alignSelf, width: 50, backgroundColor: 'powderblue' }]} />
      <View style={[styles.box, { backgroundColor: 'skyblue' }]} />
      <View style={[styles.box, { backgroundColor: 'steelblue' }]} />
    </PreviewLayout>
  );
};

/* -------------------- ALIGN CONTENT -------------------- */
const AlignContentLayout = () => {
  const [alignContent, setAlignContent] = useState('flex-start');
  return (
    <PreviewLayout
      label="Align Content"
      values={['flex-start','flex-end','stretch','center','space-between','space-around']}
      selectedValue={alignContent}
      setSelectedValue={setAlignContent}>
      {[...Array(7)].map((_, i) => (
        <View
          key={i}
          style={[styles.box, { backgroundColor: ['orangered','orange','mediumseagreen','deepskyblue','mediumturquoise','mediumslateblue','purple'][i] }]}
        />
      ))}
    </PreviewLayout>
  );
};

/* -------------------- FLEX WRAP -------------------- */
const FlexWrapLayout = () => {
  const [flexWrap, setFlexWrap] = useState('wrap');
  return (
    <PreviewLayout
      label="Flex Wrap"
      values={['wrap','nowrap']}
      selectedValue={flexWrap}
      setSelectedValue={setFlexWrap}>
      {[...Array(7)].map((_, i) => (
        <View
          key={i}
          style={[styles.box, { backgroundColor: ['orangered','orange','mediumseagreen','deepskyblue','mediumturquoise','mediumslateblue','purple'][i] }]}
        />
      ))}
    </PreviewLayout>
  );
};

/* -------------------- FLEX INTERACTIVE -------------------- */
const FlexInteractive = () => {
  const [powderblue, setPowderblue] = useState({ flexGrow: 0, flexShrink: 1, flexBasis: 50 });
  const [skyblue, setSkyblue] = useState({ flexGrow: 1, flexShrink: 0, flexBasis: 100 });
  const [steelblue, setSteelblue] = useState({ flexGrow: 0, flexShrink: 1, flexBasis: 200 });

  return (
    <PreviewLayout label="Interactive Flex">
      <View style={{ flexDirection: 'row', marginBottom: 10 }}>
        <BoxInfo color="powderblue" {...powderblue} setStyle={setPowderblue} />
        <BoxInfo color="skyblue" {...skyblue} setStyle={setSkyblue} />
        <BoxInfo color="steelblue" {...steelblue} setStyle={setSteelblue} />
      </View>
      <View style={{ flexDirection: 'row', height: 50 }}>
        <View style={{ flexBasis: powderblue.flexBasis, flexGrow: powderblue.flexGrow, flexShrink: powderblue.flexShrink, backgroundColor: 'powderblue', margin: 2 }} />
        <View style={{ flexBasis: skyblue.flexBasis, flexGrow: skyblue.flexGrow, flexShrink: skyblue.flexShrink, backgroundColor: 'skyblue', margin: 2 }} />
        <View style={{ flexBasis: steelblue.flexBasis, flexGrow: steelblue.flexGrow, flexShrink: steelblue.flexShrink, backgroundColor: 'steelblue', margin: 2 }} />
      </View>
    </PreviewLayout>
  );
};

const BoxInfo = ({ color, flexBasis, flexShrink, flexGrow, setStyle }) => (
  <View style={{ marginRight: 5 }}>
    <Text style={{ textAlign: 'center' }}>{color}</Text>
    <Text>flexBasis</Text>
    <TextInput
      value={String(flexBasis)}
      style={styles.input}
      onChangeText={text => setStyle(prev => ({ ...prev, flexBasis: isNaN(parseInt(text)) ? 50 : parseInt(text) }))}
    />
    <Text>flexShrink</Text>
    <TextInput
      value={String(flexShrink)}
      style={styles.input}
      onChangeText={text => setStyle(prev => ({ ...prev, flexShrink: isNaN(parseInt(text)) ? 1 : parseInt(text) }))}
    />
    <Text>flexGrow</Text>
    <TextInput
      value={String(flexGrow)}
      style={styles.input}
      onChangeText={text => setStyle(prev => ({ ...prev, flexGrow: isNaN(parseInt(text)) ? 0 : parseInt(text) }))}
    />
  </View>
);

/* -------------------- ROW & COLUMN GAP -------------------- */
const RowGapAndColumnGap = () => {
  const [rowGap, setRowGap] = useState(10);
  const [columnGap, setColumnGap] = useState(10);

  return (
    <PreviewLayout label="Row & Column Gap">
      <View style={{ flexDirection: 'row', flexWrap: 'wrap' }}>
        {[...Array(5)].map((_, i) => (
          <View key={i} style={[styles.box, { marginRight: columnGap, marginBottom: rowGap, backgroundColor: ['orangered','orange','mediumseagreen','deepskyblue','mediumturquoise'][i] }]} />
        ))}
      </View>
      <View style={{ flexDirection: 'row', marginTop: 10 }}>
        <Text>Row Gap:</Text>
        <TextInput value={String(rowGap)} onChangeText={v => setRowGap(Number(v))} style={styles.input} keyboardType="numeric"/>
        <Text>Col Gap:</Text>
        <TextInput value={String(columnGap)} onChangeText={v => setColumnGap(Number(v))} style={styles.input} keyboardType="numeric"/>
      </View>
    </PreviewLayout>
  );
};

/* -------------------- WIDTH & HEIGHT -------------------- */
const WidthHeightBasics = () => {
  const [widthType, setWidthType] = useState('auto');
  const [heightType, setHeightType] = useState('auto');

  return (
    <PreviewLayout label="Width & Height">
      <View style={{ alignSelf: 'flex-start', backgroundColor: 'aliceblue', height: heightType, width: widthType, padding: 15 }}>
        <View style={[styles.box, { backgroundColor: 'powderblue' }]} />
        <View style={[styles.box, { backgroundColor: 'skyblue' }]} />
        <View style={[styles.box, { backgroundColor: 'steelblue' }]} />
      </View>
      <View style={{ flexDirection: 'row', marginTop: 10 }}>
        <TouchableOpacity onPress={() => setWidthType(widthType === 'auto' ? 300 : 'auto')} style={styles.button}>
          <Text style={styles.buttonLabel}>Toggle Width</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => setHeightType(heightType === 'auto' ? 200 : 'auto')} style={styles.button}>
          <Text style={styles.buttonLabel}>Toggle Height</Text>
        </TouchableOpacity>
      </View>
    </PreviewLayout>
  );
};

/* -------------------- POSITION -------------------- */
const PositionLayout = () => {
  const [position, setPosition] = useState('relative');

  return (
    <PreviewLayout label="Position" values={['relative','absolute','static']} selectedValue={position} setSelectedValue={setPosition}>
      <View style={[styles.box, { top: 25, left: 25, position, backgroundColor: 'powderblue' }]} />
      <View style={[styles.box, { top: 50, left: 50, position, backgroundColor: 'skyblue' }]} />
      <View style={[styles.box, { top: 75, left: 75, position, backgroundColor: 'steelblue' }]} />
    </PreviewLayout>
  );
};

/* -------------------- APP -------------------- */
export default function App() {
  return (
    <ScrollView style={{ flex: 1 }} contentContainerStyle={{ paddingBottom: 50 }}>
      <Flex />
      <FlexDirectionBasics />
      <DirectionLayout />
      <JustifyContentBasics />
      <AlignItemsLayout />
      <AlignSelfLayout />
      <AlignContentLayout />
      <FlexWrapLayout />
      <FlexInteractive />
      <RowGapAndColumnGap />
      <WidthHeightBasics />
      <PositionLayout />
    </ScrollView>
  );
}

/* -------------------- STYLES -------------------- */
const styles = StyleSheet.create({
  exampleBlock: { margin: 10, padding: 10, backgroundColor: '#eee', borderRadius: 10 },
  exampleTitle: { textAlign: 'center', fontSize: 22, marginBottom: 10, fontWeight: 'bold' },
  flexExampleContainer: { flex: 1, height: 200 },
  container: { marginTop: 8, backgroundColor: 'aliceblue', minHeight: 50 },
  box: { width: 50, height: 50, margin: 2 },
  row: { flexDirection: 'row', flexWrap: 'wrap' },
  button: { padding: 8, borderRadius: 4, backgroundColor: 'oldlace', alignSelf: 'flex-start', marginRight: 10, marginBottom: 10 },
  selected: { backgroundColor: 'coral', shadowOpacity: 0, borderWidth: 0 },
  buttonLabel: { fontSize: 12, fontWeight: '500', color: 'coral' },
  selectedLabel: { color: 'white' },
  label: { textAlign: 'center', marginBottom: 10, fontSize: 16 },
  input: { borderBottomWidth: 1, padding: 3, width: 50, marginHorizontal: 5, textAlign: 'center' },
});
