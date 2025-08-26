import React from 'react';
import {View, TouchableOpacity, StyleSheet, Modal, Text} from 'react-native';
import {SVG} from '@/assets';
import {COLORS, SPACING} from '@/theme';

type FileSourcePickerProps = {
  visible: boolean;
  onClose: () => void;
  onPickDocument: () => void;
  onPickImage: () => void;
};

const FileSourcePicker = ({visible, onClose, onPickDocument, onPickImage}: FileSourcePickerProps) => {
  return (
    <Modal transparent animationType='fade' visible={visible} onRequestClose={onClose}>
      <View style={styles.overlay}>
        <View style={styles.container}>
          <Text style={styles.title}>Upload your file</Text>

          <TouchableOpacity style={styles.option} onPress={onPickDocument}>
            <SVG.DocumentIcon width={24} height={24} />
            <Text style={styles.optionText}>Choose file from documents</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.option} onPress={onPickImage}>
            <SVG.GalleryIcon width={24} height={24} />
            <Text style={styles.optionText}>Choose from Library</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.closeButton} onPress={onClose}>
            <Text style={styles.closeText}>Cancel</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
};

export default FileSourcePicker;

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: '#00000088',
    justifyContent: 'center',
    alignItems: 'center',
  },
  container: {
    backgroundColor: COLORS.white,
    borderRadius: 12,
    padding: SPACING.md,
    width: '80%',
    alignItems: 'center',
  },
  title: {
    fontWeight: 'bold',
    marginBottom: SPACING.md,
    fontSize: 18,
    color: COLORS.textPrimary,
  },
  option: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: SPACING.xs,
  },
  optionText: {
    marginLeft: SPACING.sm,
    fontSize: 16,
    color: COLORS.textPrimary,
  },
  closeButton: {
    marginTop: SPACING.md,
  },
  closeText: {
    color: COLORS.red,
    fontWeight: 'bold',
  },
});
