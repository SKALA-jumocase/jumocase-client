import React from "react";

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAgree: () => void;
}

const Modal: React.FC<ModalProps> = ({ isOpen, onClose, onAgree }) => {
  if (!isOpen) return null;

  const handleAgree = () => {
    onAgree();
    onClose();
  };

  const handleDisagree = () => {
    alert("개인정보 동의를 하지 않으시면 서비스를 이용할 수 없습니다.");
    // Optionally, you can prevent closing or redirect here if needed.
    // For now, it just shows an alert and doesn't proceed.
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center overflow-x-hidden overflow-y-auto outline-none focus:outline-none">
      <div className="fixed inset-0 bg-black opacity-50"></div> {/* Dark overlay */}
      <div className="relative mx-auto my-6 w-auto max-w-3xl">
        {/* Modal content */}
        <div className="relative flex w-full flex-col rounded-lg border-0 bg-white shadow-lg outline-none focus:outline-none">
          {/* Header */}
          <div className="flex items-start justify-between rounded-t border-b border-solid border-gray-300 p-5">
            <h3 className="text-3xl font-semibold text-indigo-900">개인정보 처리방침 동의</h3>
          </div>
          {/* Body */}
          <div className="relative flex-auto p-6">
            <p className="my-4 text-base leading-relaxed text-gray-600">
              저희 서비스는 사용자에게 맞춤형 전통주 추천을 제공하기 위해 다음과 같은 개인정보를
              수집 및 이용합니다.
            </p>
            <ul className="list-disc pl-5 text-gray-700">
              <li>
                <strong>수집 항목:</strong> 연령대, 성별, 음주 빈도, 전통주 경험 수준
              </li>
              <li>
                <strong>수집 목적:</strong> 사용자 맞춤형 전통주 추천 알고리즘 개발 및 서비스 개선
              </li>
              <li>
                <strong>보유 및 이용 기간:</strong> 서비스 이용 기간 동안 보유 및 이용하며 동의 철회
                시 즉시 파기됩니다.
              </li>
            </ul>
            <p className="my-4 text-base leading-relaxed text-gray-600">
              귀하는 개인정보 수집 및 이용에 대한 동의를 거부할 권리가 있습니다. 그러나 동의를
              거부하실 경우, 맞춤형 전통주 추천 서비스 이용이 제한될 수 있습니다.
            </p>
            <p className="my-4 text-base leading-relaxed font-semibold text-gray-600">
              상기 개인정보 수집 및 이용에 동의하십니까?
            </p>
          </div>
          {/* Footer */}
          <div className="flex items-center justify-end rounded-b border-t border-solid border-gray-300 p-6">
            <button
              className="mr-1 mb-1 rounded px-6 py-3 text-sm font-bold text-gray-800 uppercase transition-all duration-150 ease-linear outline-none focus:outline-none"
              type="button"
              onClick={handleDisagree}
            >
              동의 안 함
            </button>
            <button
              className="mr-1 mb-1 rounded bg-indigo-900 px-6 py-3 text-sm font-bold text-white uppercase shadow transition-all duration-150 ease-linear outline-none hover:shadow-lg focus:outline-none active:bg-amber-600"
              type="button"
              onClick={handleAgree}
            >
              동의함
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Modal;
