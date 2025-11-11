import React from 'react';
import {SafeAreaView, SafeAreaProvider} from 'react-native-safe-area-context';
import {StyleSheet, ScrollView, Text} from 'react-native';
import ActivityIndicatorExample from './components/ActivityIndicatorExample';
import ButtonExample from './components/ButtonExample';
import FlatlistExample from './components/FlatListExample';
import ImageExample from './components/ImageExample';
import ImageBackgroundExample from './components/ImageBg';
import KeyboardAvoidingComponent from './components/KeyboardAvoiding';
import ModalExample from './components/Modal';
import PressableExample from './components/Pressable';
import RefControlExample from './components/RefreshControl';
import ScrollExample from './components/ScrollView';
import SectionExample from './components/SectionList';
import StatusExample from './components/StatusBar';
import SwitchExample from './components/Switch';
import TextInANest from './components/Text';
import BoldAndBeautiful from './components/Text2';
import TextInputExample from './components/TextInput';
import MultilineTextInputExample from './components/TextInput2';
import TouchableHighlightExample from './components/TouchableHighlight';
import TouchableOpacityExample from './components/TouchableOpacity';
import TouchableWithoutFeedbackExample from './components/TouchablewithoutFeedback';
import ViewBoxesWithColorAndText from './components/View';
import VlistExample from './components/VirtualizedList';

export default function App() {
  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.container}>
        <ScrollView>
          <Text style={styles.header}>React Native Components Examples</Text>
          <ActivityIndicatorExample />
          <ButtonExample />
          <FlatlistExample />
          <ImageExample />
          <ImageBackgroundExample />
          <KeyboardAvoidingComponent />
          <ModalExample />
          <PressableExample />
          <RefControlExample />
          <ScrollExample />
          <SectionExample />
          <StatusExample />
          <SwitchExample />
          <TextInANest />
          <BoldAndBeautiful />
          <TextInputExample />
          <MultilineTextInputExample />
          <TouchableHighlightExample />
          <TouchableOpacityExample />
          <TouchableWithoutFeedbackExample />
          <ViewBoxesWithColorAndText />
          <VlistExample />
        </ScrollView>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  header: {
    fontSize: 20,
    textAlign: 'center',
    fontWeight: 'bold',
    marginVertical: 10,
  },
});
