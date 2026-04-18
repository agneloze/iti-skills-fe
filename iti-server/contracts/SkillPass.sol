// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract SkillPass {
    struct Badge {
        string credentialId;
        string studentId;
        string skillName;
        uint8 competencyLevel;
        uint256 issueDate;
        bool isRevoked;
    }

    mapping(string => Badge) public badges;
    address public owner;
    mapping(address => bool) public issuers;

    event BadgeIssued(string credentialId, string studentId, string skillName);
    event BadgeRevoked(string credentialId, string reason);

    modifier onlyOwner() {
        require(msg.sender == owner, "Only owner");
        _;
    }

    modifier onlyIssuer() {
        require(issuers[msg.sender] || msg.sender == owner, "Only issuer");
        _;
    }

    constructor() {
        owner = msg.sender;
        issuers[msg.sender] = true;
    }

    function addIssuer(address _issuer) public onlyOwner {
        issuers[_issuer] = true;
    }

    function issueBadge(
        string memory _credentialId,
        string memory _studentId,
        string memory _skillName,
        uint8 _competencyLevel,
        uint256 _issueDate
    ) public onlyIssuer {
        badges[_credentialId] = Badge({
            credentialId: _credentialId,
            studentId: _studentId,
            skillName: _skillName,
            competencyLevel: _competencyLevel,
            issueDate: _issueDate,
            isRevoked: false
        });
        emit BadgeIssued(_credentialId, _studentId, _skillName);
    }

    function revokeBadge(string memory _credentialId, string memory _reason) public onlyIssuer {
        require(bytes(badges[_credentialId].credentialId).length > 0, "Badge does not exist");
        badges[_credentialId].isRevoked = true;
        emit BadgeRevoked(_credentialId, _reason);
    }

    function verifyBadge(string memory _credentialId) public view returns (
        string memory studentId,
        string memory skillName,
        uint8 competencyLevel,
        bool isValid
    ) {
        Badge memory b = badges[_credentialId];
        if (bytes(b.credentialId).length == 0 || b.isRevoked) {
            return ("", "", 0, false);
        }
        return (b.studentId, b.skillName, b.competencyLevel, true);
    }
}
